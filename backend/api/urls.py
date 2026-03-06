from django.urls import path
from . import views

urlpatterns = [
    path('profile/register/', views.register_profile, name='register_profile'),
    path('profile/<str:profile_id>/', views.get_profile, name='get_profile'),
    path('profile/<str:profile_id>/card/', views.generate_card, name='generate_card'),
    path('profile/<str:profile_id>/qr/', views.generate_qr_image, name='generate_qr_image'),
    path('admin/login', views.admin_login, name='admin_login'),
    path('admin/profiles', views.list_profiles, name='list_profiles'),
]
