from rest_framework import serializers
from .models import Table, Order

class TableSerializer(serializers.ModelSerializer):
    class Meta:
        model = Table
        fields = ["id", "name", "capacity", "is_available", "created_at"]

class OrderSerializer(serializers.ModelSerializer):
    tableid_nombre = serializers.CharField(source="table_id.name", read_only=True)

    class Meta:
        model = Order
        fields = ["id", "table_id","tableid_nombre", "item_summary", "total", "status", "created_at"]