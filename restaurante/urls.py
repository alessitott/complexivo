from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import TableViewSet, OrderViewSet
from .menu_views import menu_detail, menu_list_create
from .order_event_views import order_event_detail, order_event_list_create
router = DefaultRouter()
router.register(r"mesas", TableViewSet, basename="mesas")
router.register(r"ordenes", OrderViewSet, basename="ordenes")

urlpatterns = [
    path("menu/", menu_list_create),
    path("menu//", menu_detail),
    path("order-event/", order_event_list_create),
    path("order-event//", order_event_detail),
 ]
urlpatterns += router.urls