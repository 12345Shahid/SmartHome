from rest_framework import serializers
from .models import BijliKaData

# Serializer bhai
class MasalaSerializer(serializers.ModelSerializer):
    class Meta:
        model = BijliKaData
        fields = '__all__' # sab kuch le lo
