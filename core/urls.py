
from django.urls import path

from . import views

urlpatterns = [
    path('', views.home, name='home'),

    # Authentication
    path('register/', views.register, name='register'),
    path('login/', views.user_login, name='login'),
    path('logout/', views.user_logout, name='user_logout'),

    # Main pages
    path('work/', views.work, name='work'),
    path('work/<slug:slug>/', views.project_detail, name='project_detail'),
    path('blogs/', views.blog, name='blogs'),
    path('blogs/<slug:slug>/', views.blog_post, name='blog_post'),
    path('contact/', views.contact, name='contact'),
    path('contact/sent/', views.contact_sent, name='contact_sent'),

    # SEO
    path('robots.txt', views.robots, name='robots'),

    # Ahrefs verification
    path(
        'ahrefs_e57b5e9d5d7d1aee1162f6dbc71c50e6c1e8051f398cc2551e045d0ec998462d',
        views.ahrefs_verify,
        name='ahrefs_verify'
    ),
    path(
        'ahrefs_e57b5e9d5d7d1aee1162f6dbc71c50e6c1e8051f398cc2551e045d0ec998462d.html',
        views.ahrefs_verify,
        name='ahrefs_verify_html'
    ),
]
