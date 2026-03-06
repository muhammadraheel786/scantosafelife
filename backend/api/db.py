import pymongo
from django.conf import settings
import os
from dotenv import load_dotenv
import certifi

load_dotenv()

# We use Atlas connection if provided, else a local mongodb for dev fallback.
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
client = pymongo.MongoClient(MONGO_URI, tlsCAFile=certifi.where())
db = client['scantosafe']

profiles_collection = db['profiles']
