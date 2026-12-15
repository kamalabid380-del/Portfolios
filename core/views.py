import logging
import re

from django.conf import settings
from django.contrib.auth import logout as auth_logout
from django.core.mail import EmailMessage
from django.db.models import Q
from django.http import HttpResponse
from django.shortcuts import get_object_or_404, redirect, render
from django.contrib.auth import login as auth_login
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from .models import ContactMessage, Post, Profile, Project, Skill

logger = logging.getLogger(__name__)


def notify_owner(msg):
    profile = Profile.objects.filter(is_active=True).last()
    recipient = (profile.email if profile else '') or settings.CONTACT_EMAIL
    if not recipient:
        return
    safe_name = ' '.join(msg.name.split())[:80]
    body = (
        f"New enquiry from {safe_name}\n\n"
        f"Name: {msg.name}\n"
        f"Email: {msg.email}\n"
        f"Phone: {msg.phone or 'not given'}\n\n"
        f"{msg.message}\n"
    )
    try:
        mail = EmailMessage(
            f"Portfolio enquiry from {safe_name}",
            body,
            settings.DEFAULT_FROM_EMAIL,
            [recipient],
            reply_to=[msg.email.strip()],
        )
        mail.send(fail_silently=False)
    except Exception:
        logger.exception('Contact notification email failed')


def home(request):
    return render(request, 'core/home.html', {
        'projects': Project.objects.filter(is_featured=True),
        'skills': Skill.objects.all(),
    })


def work(request):
    skill = request.GET.get('skill', '').strip()
    projects = Project.objects.all()
    tokens = [t for t in re.split(r'[^A-Za-z0-9+#.]+', skill) if t]
    if tokens:
        match = Q()
        for token in tokens:
            match |= Q(tech__icontains=token)
        projects = projects.filter(match)
    return render(request, 'core/work.html', {
        'projects': projects,
        'active_skill': skill,
    })


def project_detail(request, slug):
    project = get_object_or_404(Project, slug=slug)
    return render(request, 'core/project_detail.html', {'project': project})


def blog(request):
    return render(request, 'core/blog.html', {
        'posts': Post.objects.filter(is_published=True),
    })


def blog_post(request, slug):
    post = get_object_or_404(Post, slug=slug, is_published=True)
    return render(request, 'core/blog_detail.html', {'post': post})


def contact(request):
    if request.method == 'POST':
        name = request.POST.get('name', '').strip()
        email = request.POST.get('email', '').strip()
        phone = request.POST.get('phone', '').strip()
        message = request.POST.get('message', '').strip()
        if name and email and message:
            msg = ContactMessage.objects.create(
                name=name, email=email, phone=phone, message=message,
            )
            notify_owner(msg)
            return redirect('contact_sent')
    return render(request, 'core/contact.html', {'sent': False})


def contact_sent(request):
    return render(request, 'core/contact.html', {'sent': True})


def robots(request):
    sitemap_url = request.build_absolute_uri('/sitemap.xml')
    return HttpResponse(
        f"User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: {sitemap_url}\n",
        content_type='text/plain',
    )


AHERFS_KEY = 'ahrefs_e57b5e9d5d7d1aee1162f6dbc71c50e6c1e8051f398cc2551e045d0ec998462d'


def ahrefs_verify(request):
    return HttpResponse(AHERFS_KEY, content_type='text/html')


def admin_logout(request):
    auth_logout(request)
    return redirect('/admin/')
# USER REGISTRATION
def register(request):
    if request.user.is_authenticated:
        return redirect('home')

    form = UserCreationForm(request.POST or None)

    if request.method == 'POST' and form.is_valid():
        user = form.save()
        auth_login(request, user)
        return redirect('home')

    return render(request, 'core/register.html', {'form': form})


# USER LOGIN
def user_login(request):
    if request.user.is_authenticated:
        return redirect('home')

    form = AuthenticationForm(request, data=request.POST or None)

    if request.method == 'POST' and form.is_valid():
        auth_login(request, form.get_user())
        return redirect('home')

    return render(request, 'core/login.html', {'form': form})


# USER LOGOUT
def user_logout(request):
    if request.method == 'POST':
        auth_logout(request)

    return redirect('home')
