from django.db import models

# Model hai boss
class BijliKaData(models.Model):
    kabHua = models.DateTimeField(auto_now_add=True) # waqt
    garmi = models.FloatField() # celsius mein
    taqat = models.FloatField() # watts mein
    
    def __str__(self):
        return f"{self.kabHua} - {self.garmi}C - {self.taqat}W"
