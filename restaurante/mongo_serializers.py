from rest_framework import serializers
from .models import Table

class MenuSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=120)
    category = serializers.CharField(required=False)
    price = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
        required=False
    )
    is_available = serializers.BooleanField(default=True)
    created_at = serializers.DateField(required=False) 

class OrderEventSerializer(serializers.Serializer):
    order_id = serializers.IntegerField() 
    class Type:
        CREATED= "creado"
        SENT_TO_KITCHEN= "enviado a la cocina"
        SERVED = "servido"
        PAID = "pagado"
        CANCELLED ="cancelado"

        CHOICES = [
            (CREATED, "Creado"),
            (SENT_TO_KITCHEN, "Enviado a la cocina"),
            (SERVED, "Servido"),
            (PAID, "Pagado"),
            (CANCELLED, "Cancelado"),
            
        ]# ID de Vehiculo (Postgres)
    event_type = serializers.ChoiceField(
        choices=Type.CHOICES,
        default=Type.CREATED
    )
    class Source:
        WEB = "web"
        MOBILE = "movil"
        SYSTEM = "sistema"

        CHOICES = [
            (WEB, "Web"),
            (MOBILE, "Movil"),
            (SYSTEM, "Sistema"),
        ]
    soure = serializers.ChoiceField(
        choices=Source.CHOICES,
        default=Source.SYSTEM
    )# ObjectId (string) de service_types
    note = serializers.CharField(required=False)
    created_at = serializers.DateField(required=False)    
