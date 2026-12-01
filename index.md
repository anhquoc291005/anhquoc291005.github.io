---
layout: default
---

{% assign cv_pdf = site.static_files | where: 'path', '/assets/cv.pdf' | first %}
{% assign cv_link = '#cv' %}
{% if cv_pdf %}{% assign cv_link = cv_pdf.path | relative_url %}{% endif %}

[About](#gioi-thieu) [Education](#hoc-van) [Experience](#kinh-nghiem) [Research](#research) [Publications](#cong-bo) [Awards](#awards) [Skills](#ky-nang) [Contact](#lien-he) [CV]({{ cv_link }})
{: .profile-nav }

![Portrait of Anh Quoc](./images/portrait.jpg)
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

My research focuses on robot learning and electroencephalography (EEG) signal analysis and processing. In robot learning, particularly imitation learning, I explore how robots can learn to understand their physical environment and perform manipulation tasks through human guidance. In EEG research, I focus on extracting features associated with human anticipation and observation, with the goal of using EEG as a channel for human intervention in robotic tasks.

## Education {#hoc-van}

2023 – Present
: **B.Eng. in Mechatronics Engineering**

  Hanoi University of Science and Technology · Hanoi, Vietnam
  {: .affiliation }

  **GPA:** 3.2/4.0

  **Core Knowledge:** Machine Learning, CNN, Signal Processing, Imitation Learning and electroencephalography (EEG).

  **English:** Preparing for IELTS Academic, with a target of 6.0–6.5 by March 2027.
{: .experience-list }

## Experience {#kinh-nghiem}

January 2026 – Present
: **Research Collaborator**

  VNU Vietnam Japan University · Ha Noi
  {: .affiliation }

  Classification of Arabica and Robusta coffee based on differences in EEG signals; see the projects below.
{: .experience-list }

## Research {#research}

Research details coming soon.
{: .pending }

## Publications {#cong-bo}

Publications coming soon.
{: .pending }

## Awards {#awards}

2024–2025
: **Very Good · Academic Achievement Scholarship**

  Semester 1 · Hanoi University of Science and Technology
{: .experience-list }

## Skills {#ky-nang}

Embodied robotics
: SO101 manipulator

Software
: Python · PyTorch · MNE · MuJoCo

Hardware
: Real-time control
{: .skills-list }

## Contact {#lien-he}

[GitHub · @anhquoc291005](https://github.com/anhquoc291005)

## CV {#cv}

{% if cv_pdf %}
[View CV PDF]({{ cv_link }})
{% else %}
CV PDF coming soon.
{: .pending }
{% endif %}
