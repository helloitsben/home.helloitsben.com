import os
import sys

# Replace 'username' and 'domain.com' with your DreamHost details on the server
INTERP = os.path.expanduser("~/my_portfolio/venv/bin/python3")
if sys.executable != INTERP:
    os.execl(INTERP, INTERP, *sys.argv)

sys.path.append(os.getcwd())
os.environ['DJANGO_SETTINGS_MODULE'] = 'config.settings'

from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()