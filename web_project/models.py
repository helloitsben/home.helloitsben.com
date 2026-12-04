from django.db import models

class SitePost(models.Model):
    id = models.BigAutoField(primary_key=True, db_column='ID')
    post_title = models.CharField(max_length=255)
    post_content = models.TextField()
    post_excerpt = models.TextField(blank=True, null=True)
    post_type = models.CharField(max_length=20)
    post_status = models.CharField(max_length=20)
    menu_order = models.IntegerField(default=0)

    class Meta:
        managed = False
        db_table = 'site_posts'


class SitePostMeta(models.Model):
    meta_id = models.BigAutoField(primary_key=True)
    post = models.ForeignKey(SitePost, on_delete=models.DO_NOTHING, db_column='post_id')
    meta_key = models.CharField(max_length=255)
    meta_value = models.TextField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'site_postmeta'