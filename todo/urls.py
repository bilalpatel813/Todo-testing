from django.urls import path  , include 
from rest_framework.routers import DefaultRouter
from .views import todoAPI
router = DefaultRouter()
router.register('tasks', todoAPI, basename='tasks')
urlpatterns = [
    path('', include(router.urls))
]
