# Todo frontend (React + Vite)

1. `npm install`
2. Start Django: `python manage.py runserver`
3. `npm run dev` and open http://localhost:5173

## Configure
- API path: edit `BASE` in `src/api.js` (default `/api/tasks/`), or set `VITE_API_URL`.
- Django address: edit the proxy target in `vite.config.js` (default http://127.0.0.1:8000).
- Task fields: the UI uses `title` (text) and `completed` (boolean). Rename them in `App.jsx` if your model differs.

## Django side
```python
# urls.py
from rest_framework.routers import DefaultRouter
router = DefaultRouter()
router.register("tasks", todoAPI, basename="task")
urlpatterns = [path("api/", include(router.urls))]
```
For production (frontend on a different domain), install `django-cors-headers`
and set `VITE_API_URL` to your full API URL.
