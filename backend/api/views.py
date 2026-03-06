import io
import uuid
import datetime
import qrcode
from django.http import HttpResponse, JsonResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .db import profiles_collection
from bson import json_util
import json
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter, landscape, inch
from reportlab.lib import colors

@api_view(['POST'])
def register_profile(request):
    data = request.data
    # Required fields
    required_fields = ['full_name', 'dob', 'blood_group', 'phone', 'emergency_contact']
    missing = [f for f in required_fields if not data.get(f)]
    if missing:
        return Response({'success': False, 'message': f'Missing fields: {", ".join(missing)}'}, status=400)
    
    profile_id = str(uuid.uuid4())
    profile_data = {
        'profile_id': profile_id,
        'full_name': data.get('full_name'),
        'dob': data.get('dob'),
        'blood_group': data.get('blood_group'),
        'address': data.get('address', ''),
        'guardian_name': data.get('guardian_name', ''),
        'phone': data.get('phone', ''),
        'emergency_contact': data.get('emergency_contact', ''),
        'medical_conditions': data.get('medical_conditions', ''),
        'allergies': data.get('allergies', ''),
        'medications': data.get('medications', ''),
        'created_at': datetime.datetime.utcnow().isoformat()
    }
    
    # insert to mongodb
    profiles_collection.insert_one(profile_data)
    
    # Remove _id (ObjectId) before returning
    if '_id' in profile_data:
        del profile_data['_id']
        
    return Response({'success': True, 'profile_id': profile_id, 'data': profile_data})

@api_view(['GET'])
def get_profile(request, profile_id):
    profile = profiles_collection.find_one({'profile_id': profile_id})
    if not profile:
        return Response({'success': False, 'message': 'Profile not found'}, status=404)
        
    if '_id' in profile:
        del profile['_id']
        
    return Response({'success': True, 'data': profile})

@api_view(['GET'])
def generate_card(request, profile_id):
    profile = profiles_collection.find_one({'profile_id': profile_id})
    if not profile:
        return Response({'success': False, 'message': 'Profile not found'}, status=404)
    
    # We will generate a PDF containing a beautiful medical ID card and the QR code pointing to frontend page.
    # Frontend URL base - we get from querystring or default to a localhost setup
    base_url = request.GET.get('base_url', 'http://localhost:5173')
    qr_data = f"{base_url}/profile/{profile_id}"
    
    qr = qrcode.QRCode(version=1, box_size=10, border=2)
    qr.add_data(qr_data)
    qr.make(fit=True)
    img = qr.make_image(fill_color='black', back_color='white')
    
    # Save QR code into memory buffer
    buffer = io.BytesIO()
    
    # Create PDF
    pdf = canvas.Canvas(buffer, pagesize=(3.37 * inch, 2.12 * inch)) # Standard CR80 Card Size
    pdf.setTitle('Medical ID Card')
    
    # Card Background Draw
    pdf.setFillColorRGB(0.9, 0.9, 0.95)
    pdf.rect(0, 0, 3.37 * inch, 2.12 * inch, stroke=0, fill=1)
    
    # Title "SCAN TO SAVE LIFE"
    pdf.setFillColor(colors.darkred)
    pdf.setFont("Helvetica-Bold", 12)
    pdf.drawString(10, 2.12 * inch - 20, "SCAN TO SAVE LIFE")
    
    # Profile Info
    pdf.setFillColor(colors.black)
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawString(10, 2.12 * inch - 40, f"Name: {profile.get('full_name')}")
    
    pdf.setFont("Helvetica", 8)
    pdf.drawString(10, 2.12 * inch - 55, f"Blood: {profile.get('blood_group')}")
    pdf.drawString(10, 2.12 * inch - 68, f"Emergency: {profile.get('emergency_contact')}")
    
    # Provide a short snippet of allergies if any
    allergies = profile.get('allergies', '')
    if allergies:
        pdf.drawString(10, 2.12 * inch - 81, f"Allergies: {allergies[:15]}...")
    
    # Draw QR code (QR size is approx 1 inch)
    # img object to PDF. ReportLab can draw PIL Image!
    import tempfile
    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as temp_file:
        img.save(temp_file.name)
        pdf.drawImage(temp_file.name, 3.37 * inch - 10 - 70, 2.12 * inch - 85, width=70, height=70)
        
    pdf.setFillColor(colors.red)
    pdf.setFont("Helvetica-Bold", 6)
    pdf.drawString(3.37 * inch - 10 - 65, 2.12 * inch - 95, "SCAN ME FOR MORE INFO")
    
    pdf.showPage()
    pdf.save()
    
    buffer.seek(0)
    response = HttpResponse(buffer.getvalue(), content_type='application/pdf')
    response['Content-Disposition'] = f'attachment; filename="medical_card_{profile_id}.pdf"'
    return response


@api_view(['POST'])
def admin_login(request):
    email = request.data.get('email')
    password = request.data.get('password')
    
    if email == 'scantosafe@admin.com' and password == 'scantosafe@2026':
        return Response({'success': True, 'message': 'Login successful'})
    else:
        return Response({'success': False, 'message': 'Invalid credentials'}, status=401)

@api_view(['GET'])
def list_profiles(request):
    # In a real app, you'd check a token here. For now, we'll just return all.
    profiles = list(profiles_collection.find().sort('created_at', -1))
    for p in profiles:
        if '_id' in p:
            p['_id'] = str(p['_id'])
            
    return Response({'success': True, 'data': profiles})


@api_view(['GET'])
def generate_qr_image(request, profile_id):
    profile = profiles_collection.find_one({'profile_id': profile_id})
    if not profile:
        return Response({'success': False, 'message': 'Profile not found'}, status=404)
        
    base_url = request.GET.get('base_url', 'http://localhost:5173')
    qr_data = f"{base_url}/profile/{profile_id}"
    
    qr = qrcode.QRCode(version=1, box_size=20, border=1) # High res for solo download
    qr.add_data(qr_data)
    qr.make(fit=True)
    img = qr.make_image(fill_color='black', back_color='white')
    
    buffer = io.BytesIO()
    img.save(buffer, format="PNG")
    buffer.seek(0)
    
    response = HttpResponse(buffer.getvalue(), content_type='image/png')
    response['Content-Disposition'] = f'attachment; filename="qr_code_{profile_id}.png"'
    return response

