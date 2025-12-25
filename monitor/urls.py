from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DikhawaViewSet

# Rasta banao
gali = DefaultRouter()
gali.register(r'data', DikhawaViewSet)

urlpatterns = [
    path('api/', include(gali.urls)), # api gali
]
