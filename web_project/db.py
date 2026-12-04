import re

from django.db import connection
from django.utils.html import format_html, format_html_join

_LINK_PLACEHOLDER_PATTERN = re.compile(r"\{\{([A-Za-z0-9]+)\}\}")


def _replace_link_placeholders(
    value: str, link_cache: dict[str, list[dict]]
) -> str:
    parts = []
    position = 0

    for match in _LINK_PLACEHOLDER_PATTERN.finditer(value):
        parts.append(value[position:match.start()])
        link_title = match.group(1)
        if link_title not in link_cache:
            link_cache[link_title] = call_link_by_title_procedure(link_title)

        links = link_cache[link_title]
        if links:
            link = links[0]
            parts.append(
                format_html(
                    '<a href="{}" target="_blank">{}</a>',
                    link['url'],
                    link['link_title'],
                )
            )
        else:
            parts.append(match.group(0))
        position = match.end()

    if not parts:
        return value

    parts.append(value[position:])
    return format_html_join('', '{}', ((part,) for part in parts))

def call_posts_procedure(post_type: str) -> list[dict]:
    """
    Executes `sp_get_posts_by_type` and maps rows into clean dictionaries
    for Django templates.
    """
    with connection.cursor() as cursor:
        cursor.callproc('sp_get_posts_by_type', [post_type])
        columns = [col[0] for col in cursor.description]
        results = [dict(zip(columns, row)) for row in cursor.fetchall()]

        while cursor.nextset():
            pass
            
    link_cache: dict[str, list[dict]] = {}
    for result in results:
        for column, value in result.items():
            if isinstance(value, str):
                result[column] = _replace_link_placeholders(value, link_cache)

    return results


def call_links_procedure() -> list[dict]:
    """Executes `sp_get_links` and maps its rows into dictionaries."""
    with connection.cursor() as cursor:
        cursor.callproc('sp_get_links')
        columns = [col[0] for col in cursor.description]
        results = [dict(zip(columns, row)) for row in cursor.fetchall()]

        while cursor.nextset():
            pass

    return results


def call_link_by_title_procedure(link_title: str) -> list[dict]:
    """Executes `sp_get_link_by_title` and maps its rows into dictionaries."""
    with connection.cursor() as cursor:
        cursor.callproc('sp_get_link_by_title', [link_title])
        columns = [col[0] for col in cursor.description]
        results = [dict(zip(columns, row)) for row in cursor.fetchall()]

        while cursor.nextset():
            pass

    return results

