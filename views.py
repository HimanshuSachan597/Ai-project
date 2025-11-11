


# import os
# from dotenv import load_dotenv
# load_dotenv()

# import google.generativeai as genai
# from rest_framework import viewsets, status
# from rest_framework.decorators import api_view
# from rest_framework.response import Response
# from .models import Node, Edge, Message
# from .serializers import NodeSerializer, EdgeSerializer, MessageSerializer

# # ==========================
# #  Gemini AI Config
# # ==========================
# GENAI_API_KEY = os.getenv("GEMINI_API_KEY")

# if GENAI_API_KEY:
#     genai.configure(api_key=GENAI_API_KEY)
# else:
#     print("⚠️ Warning: GEMINI_API_KEY not found in .env file")


# # ==========================
# #  ViewSets for CRUD APIs
# # ==========================
# class NodeViewSet(viewsets.ModelViewSet):
#     queryset = Node.objects.all().order_by('-created_at')
#     serializer_class = NodeSerializer


# class EdgeViewSet(viewsets.ModelViewSet):
#     queryset = Edge.objects.all().order_by('-created_at')
#     serializer_class = EdgeSerializer


# class MessageViewSet(viewsets.ModelViewSet):
#     queryset = Message.objects.all().order_by('-created_at')
#     serializer_class = MessageSerializer


# # ==========================
# #  Ask Gemini Endpoint (UPDATED)
# # ==========================
# @api_view(['POST'])
# def ask_gemini(request):
#     """
#     Expected body: { "question": "your question text" }
#     Workflow:
#       1. Save user message
#       2. Send to Gemini, get AI answer
#       3. Save AI message + Node
#       4. Return node + messages
#     """
#     question = request.data.get("question")

#     if not question:
#         return Response({"error": "Question is required"}, status=status.HTTP_400_BAD_REQUEST)

#     # 1️ Save user message
#     user_msg = Message.objects.create(role="user", text=question)

#     # 2️ Call Gemini
#     if not GENAI_API_KEY:
#         return Response({"error": "GEMINI_API_KEY not configured in .env"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

#     try:
#         #  Updated model + call syntax for latest SDK (v0.8.5)
#         model = genai.GenerativeModel("gemini-2.5-flash")
#         response = model.generate_content([question])  #  new syntax (list)
#         ai_answer = getattr(response, "text", "").strip() or "(No response text)"
#         print("✅ Gemini Answer:", ai_answer)

#     except Exception as e:
#         print("🔥 Gemini error:", e)
#         ai_answer = f"(⚠️ Gemini Error) Could not generate answer: {str(e)}"

#     # 3️ Save AI node & message
#     node = Node.objects.create(title=question, content=ai_answer)
#     ai_msg = Message.objects.create(role="ai", text=ai_answer, node=node)

#     # 4️ Return serialized response
#     node_data = NodeSerializer(node).data
#     messages_data = MessageSerializer([user_msg, ai_msg], many=True).data

#     return Response({
#         "message": "AI answer generated successfully",
#         "node": node_data,
#         "messages": messages_data
#     }, status=status.HTTP_201_CREATED)


# # ==========================
# #  Create Subnode
# # ==========================
# @api_view(['POST'])
# def create_subnode(request):
#     """
#     Expected body: { "parent_id": 1, "selected_text": "some text" }
#     Creates a child node + edge (relation=subtopic)
#     """
#     parent_id = request.data.get("parent_id")
#     selected_text = request.data.get("selected_text")

#     if not parent_id or not selected_text:
#         return Response({"error": "parent_id and selected_text required"}, status=status.HTTP_400_BAD_REQUEST)

#     try:
#         parent = Node.objects.get(id=parent_id)
#     except Node.DoesNotExist:
#         return Response({"error": "Parent node not found"}, status=status.HTTP_404_NOT_FOUND)

#     # Create child node
#     child = Node.objects.create(title=selected_text, content="")
#     Edge.objects.create(source=parent, target=child, relation="subtopic")

#     return Response({
#         "message": "Subnode created successfully",
#         "parent_id": parent.id,
#         "child": NodeSerializer(child).data
#     }, status=status.HTTP_201_CREATED)


import os
from dotenv import load_dotenv
load_dotenv()

import google.generativeai as genai
from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Node, Edge, Message
from .serializers import NodeSerializer, EdgeSerializer, MessageSerializer

# ==========================
#  Gemini AI Config
# ==========================
GENAI_API_KEY = os.getenv("GEMINI_API_KEY")

if GENAI_API_KEY:
    genai.configure(api_key=GENAI_API_KEY)
else:
    print("⚠️ Warning: GEMINI_API_KEY not found in .env file")


# ==========================
#  ViewSets for CRUD APIs
# ==========================
class NodeViewSet(viewsets.ModelViewSet):
    queryset = Node.objects.all().order_by('-created_at')
    serializer_class = NodeSerializer


class EdgeViewSet(viewsets.ModelViewSet):
    queryset = Edge.objects.all().order_by('-created_at')
    serializer_class = EdgeSerializer


class MessageViewSet(viewsets.ModelViewSet):
    queryset = Message.objects.all().order_by('-created_at')
    serializer_class = MessageSerializer


# ==========================
#  Ask Gemini Endpoint (with Auto Edge Linking)
# ==========================
@api_view(['POST'])
def ask_gemini(request):
    """
    Expected body: { "question": "your question text" }
    Workflow:
      1. Save user message
      2. Send to Gemini, get AI answer
      3. Save AI message + Node
      4. Auto-link new node with previous one
      5. Return node + messages
    """
    question = request.data.get("question")

    if not question:
        return Response({"error": "Question is required"}, status=status.HTTP_400_BAD_REQUEST)

    # 1️ Save user message
    user_msg = Message.objects.create(role="user", text=question)

    # 2️ Call Gemini
    if not GENAI_API_KEY:
        return Response({"error": "GEMINI_API_KEY not configured in .env"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    try:
        model = genai.GenerativeModel("gemini-2.0-flash")
        response = model.generate_content([question])
        ai_answer = getattr(response, "text", "").strip() or "(No response text)"
        print("✅ Gemini Answer:", ai_answer)

    except Exception as e:
        print("🔥 Gemini error:", e)
        ai_answer = f"(⚠️ Gemini Error) Could not generate answer: {str(e)}"

    # 3️ Save AI node & message
    node = Node.objects.create(title=question, content=ai_answer)
    ai_msg = Message.objects.create(role="ai", text=ai_answer, node=node)

    #  4️ Auto-link with previous node (create edge)
    last_node = Node.objects.exclude(id=node.id).order_by('-created_at').first()
    if last_node:
        Edge.objects.create(source=last_node, target=node, relation="related_to")

    # 5️ Return serialized response
    node_data = NodeSerializer(node).data
    messages_data = MessageSerializer([user_msg, ai_msg], many=True).data

    return Response({
        "message": "AI answer generated successfully",
        "node": node_data,
        "messages": messages_data
    }, status=status.HTTP_201_CREATED)


#  Create Subnode Endpoint (Child Node + Edge)
# ==========================
@api_view(['POST'])
def create_subnode(request):
    """
    Expected body: { "parent_id": 1, "selected_text": "some text" }
    Creates a child node + edge (relation=subtopic)
    """
    parent_id = request.data.get("parent_id")
    selected_text = request.data.get("selected_text")

    if not parent_id or not selected_text:
        return Response({"error": "parent_id and selected_text required"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        parent = Node.objects.get(id=parent_id)
    except Node.DoesNotExist:
        return Response({"error": "Parent node not found"}, status=status.HTTP_404_NOT_FOUND)

    #  Create child node + auto edge
    child = Node.objects.create(title=selected_text, content="")
    Edge.objects.create(source=parent, target=child, relation="subtopic")

    return Response({
        "message": "Subnode created successfully",
        "parent_id": parent.id,
        "child": NodeSerializer(child).data
    }, status=status.HTTP_201_CREATED)
