


from django.db import models

# ======================
#1. Node model
# ======================
class Node(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)  # 👈 auto timestamp

    def __str__(self):
        return self.title[:50]

# ======================
#  2. Edge model
# ======================
class Edge(models.Model):
    source = models.ForeignKey(Node, related_name='source_edges', on_delete=models.CASCADE)
    target = models.ForeignKey(Node, related_name='target_edges', on_delete=models.CASCADE)
    relation = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)  # 👈 timestamp

    def __str__(self):
        return f"{self.source.title} → {self.target.title} ({self.relation})"

# ======================
# 3. Message model (for persistent chat)
# ======================
class Message(models.Model):
    ROLE_CHOICES = (
        ('user', 'User'),
        ('ai', 'AI'),
    )

    role = models.CharField(max_length=10, choices=ROLE_CHOICES)
    text = models.TextField()
    node = models.ForeignKey(Node, related_name='messages', null=True, blank=True, on_delete=models.SET_NULL)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.role}: {self.text[:60]}"
