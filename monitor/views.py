from rest_framework import viewsets
from .models import BijliKaData
from .serializers import MasalaSerializer

# View set kar raha hu
class DikhawaViewSet(viewsets.ModelViewSet):
    # ulta pulta sorting
    queryset = BijliKaData.objects.all().order_by('-kabHua')
    serializer_class = MasalaSerializer
    
    def perform_create(self, serializer):
        # Kuch check weck nahi sidha save
        serializer.save()
