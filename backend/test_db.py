import os
from dotenv import load_dotenv
import pymongo
import certifi

load_dotenv()
try:
    MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
    client = pymongo.MongoClient(MONGO_URI, tlsCAFile=certifi.where(), serverSelectionTimeoutMS=5000)
    client.admin.command('ping')
    print("Pinged your deployment. You successfully connected to MongoDB!")
except Exception as e:
    import traceback
    with open("error.txt", "w") as f:
        f.write(traceback.format_exc())
