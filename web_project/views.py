from django.shortcuts import render
from .db import call_links_procedure, call_posts_procedure

def home(request):
    about_list = call_posts_procedure('about')
    profile = about_list[0] if about_list else {}

    context = {
        'profile': profile,
        'experiences': call_posts_procedure('experience'),
        'hobbies': call_posts_procedure('hobby'),
        'links': call_links_procedure(),
    }
    return render(request, 'home.html', context)

