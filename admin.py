from django.contrib import admin

# Register your models here.
# from django.contrib import admin
from .models import Node, Edge, Message

@admin.register(Node)
class NodeAdmin(admin.ModelAdmin):
    list_display = ('id','title','created_at')
    search_fields = ('title','content')

@admin.register(Edge)
class EdgeAdmin(admin.ModelAdmin):
    list_display = ('id','source','target','relation','created_at')

@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ('id','role','text','node','created_at')
    list_filter = ('role',)
