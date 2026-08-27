from django.contrib import admin
from .models import Product, Order


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'name',
        'category',
        'price',
        'stock'
    )

    list_filter = (
        'category',
    )

    search_fields = (
        'name',
        'description'
    )


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'name',
        'email',
        'phone',
        'total',
        'status',
        'created_at'
    )

    list_filter = (
        'status',
    )

    search_fields = (
        'name',
        'email',
        'phone'
    )