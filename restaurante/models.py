from django.db import models

class Table(models.Model):
    name = models.CharField(max_length=50, unique=True)
    capacity = models.IntegerField(max_length=20)
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.name

class Order(models.Model):
    table_id = models.ForeignKey(Table, on_delete=models.PROTECT, related_name="mesa")
    item_summary = models.CharField(max_length=50)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    class Estado(models.TextChoices):
        PENDING= "pendiente","Reservado"
        IN_PROGRESS= "en progreso","En progreso"
        SERVED= "servido","Servido"
        PAID = "pagado","Pagado"
    status = models.CharField(
        max_length=20,
        choices=Estado.choices,
        default=Estado.PENDING)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.table_id.name} {self.item_sumary} ({self.status})"