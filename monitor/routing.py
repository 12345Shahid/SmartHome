from django.urls import re_path
from . import consumers

# Rasta websocket ka
websocket_urlpatterns = [
    re_path(r'ws/energy/$', consumers.BijliChor.as_asgi()),
]
