---
layout: default
---

{% assign cv_pdf = site.static_files | where: 'path', '/assets/cv.pdf' | first %}
{% assign cv_link = '#cv' %}
{% if cv_pdf %}{% assign cv_link = cv_pdf.path | relative_url %}{% endif %}

[Giới thiệu](#gioi-thieu) [Học vấn](#hoc-van) [Kinh nghiệm](#kinh-nghiem) [Dự án](#du-an) [Công bố](#cong-bo) [Kỹ năng](#ky-nang) [Liên hệ](#lien-he) [CV]({{ cv_link }})
{: .profile-nav }

![Ảnh đại diện trên GitHub](https://github.com/anhquoc291005.png?size=320)
{: .profile-avatar }

**Portfolio cá nhân**
{: .profile-label }

# Anh Quoc
{: .profile-name }

Kinh nghiệm, học vấn và dự án kỹ thuật
{: .profile-role }

[Xem GitHub](https://github.com/anhquoc291005) [{% if cv_pdf %}Xem CV PDF{% else %}Thông tin CV{% endif %}]({{ cv_link }})
{: .profile-links }

## Giới thiệu {#gioi-thieu}

Hồ sơ đang được cập nhật.
{: .pending }

## Học vấn {#hoc-van}

Thời gian học
: **Trường và chuyên ngành**
  Thông tin học vấn đang được cập nhật.
{: .experience-list }

## Kinh nghiệm {#kinh-nghiem}

Thời gian làm việc
: **Vị trí và đơn vị**
  Thông tin về vị trí, tổ chức và đóng góp đang được cập nhật.
{: .experience-list }

## Dự án {#du-an}

Dự án sẽ được bổ sung.
{: .pending }

## Công bố và giải thưởng {#cong-bo}

Thông tin sẽ được bổ sung.
{: .pending }

## Kỹ năng {#ky-nang}

Thông tin kỹ năng sẽ được bổ sung.
{: .pending }

## Liên hệ {#lien-he}

[GitHub · @anhquoc291005](https://github.com/anhquoc291005)

## CV {#cv}

{% if cv_pdf %}
[Xem CV bản PDF]({{ cv_link }})
{% else %}
Bản CV PDF sẽ được bổ sung.
{: .pending }
{% endif %}
