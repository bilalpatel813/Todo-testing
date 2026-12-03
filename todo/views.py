from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from .models import Task
from .serializers import *
# Create your views here.

class todoAPI(ModelViewSet):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
