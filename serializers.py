 

from rest_framework import serializers
from .models import Node, Edge, Message


#  1️ Message Serializer
class MessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = '__all__'


# 2 Node Serializer (include related messages)
class NodeSerializer(serializers.ModelSerializer):
    messages = MessageSerializer(many=True, read_only=True)  # 👈 Node ke messages dikhayenge

    class Meta:
        model = Node
        fields = '__all__'


#  3️ Edge Serializer
class EdgeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Edge
        fields = '__all__'
