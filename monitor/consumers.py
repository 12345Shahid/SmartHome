import json
import asyncio
import random
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from .models import BijliKaData

# Ye chor bijli churayega
class BijliChor(AsyncWebsocketConsumer):
    async def connect(self):
        # Aaja bhai
        await self.accept()
        self.jinda_hai = True
        # Background mein kaam chalu
        asyncio.create_task(self.fek_bhai())

    async def disconnect(self, close_code):
        # Bhag gaya
        self.jinda_hai = False

    # DB mein daal de
    @database_sync_to_async
    def save_kar_le(self, g, t):
        BijliKaData.objects.create(garmi=g, taqat=t)

    # Fake data fek
    async def fek_bhai(self):
        while self.jinda_hai:
            g = random.uniform(20.0, 45.0) # Garmi badh rahi hai
            t = random.uniform(200.0, 1000.0) # Bill jyada aayega
            
            # Save bhi kar
            await self.save_kar_le(g, t)
            
            payload = {
                'garmi': g,
                'taqat': t
            }
            # Bhejo
            try:
                await self.send(text_data=json.dumps(payload))
            except:
                break # Agar connection toot gaya
                
            await asyncio.sleep(2) # Thoda saans le
