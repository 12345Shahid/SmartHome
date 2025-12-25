from django.contrib import admin
from django.urls import path, include

# Main darwaza
urlpatterns = [
    path('admin/', admin.site.urls), # boss ka adda
    path('', include('monitor.urls')), # monitor ka rasta
]
