---
layout: default
---

{% assign cv_pdf = site.static_files | where: 'path', '/assets/cv.pdf' | first %}
{% assign cv_link = '#cv' %}
{% if cv_pdf %}{% assign cv_link = cv_pdf.path | relative_url %}{% endif %}

[About](#gioi-thieu) [Education](#hoc-van) [Experience](#kinh-nghiem) [Projects](#du-an) [Publications](#cong-bo) [Skills](#ky-nang) [Contact](#lien-he) [CV]({{ cv_link }})
{: .profile-nav }

![GitHub profile photo of Anh Quoc](https://github.com/anhquoc291005.png?size=320)
{: .profile-avatar }

**Personal portfolio**
{: .profile-label }

# Anh Quoc
{: .profile-name }

Experience, education and engineering projects
{: .profile-role }

[View GitHub](https://github.com/anhquoc291005) [{% if cv_pdf %}View CV PDF{% else %}CV details{% endif %}]({{ cv_link }})
{: .profile-links }

## About {#gioi-thieu}

Profile details coming soon.
{: .pending }

## Education {#hoc-van}

Study period
: **Institution and degree**
  Education details coming soon.
{: .experience-list }

## Experience {#kinh-nghiem}

Employment period
: **Role and organization**
  Experience details coming soon.
{: .experience-list }

## Projects {#du-an}

Projects coming soon.
{: .pending }

## Publications & Awards {#cong-bo}

Details coming soon.
{: .pending }

## Skills {#ky-nang}

Skills coming soon.
{: .pending }

## Contact {#lien-he}

[GitHub · @anhquoc291005](https://github.com/anhquoc291005)

## CV {#cv}

{% if cv_pdf %}
[View CV PDF]({{ cv_link }})
{% else %}
CV PDF coming soon.
{: .pending }
{% endif %}
