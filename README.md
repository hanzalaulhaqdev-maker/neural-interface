# Neural Interface

A futuristic, AI-themed developer portfolio with an animated neural-network background, a database-driven skills and projects section, and a contact form that saves messages.

| | |
|---|---|
| **Author** | Hanzala ul haq |
| **Date** | December 2026 |
| **Built with** | PHP, MySQL, Bootstrap 5, jQuery |

## 1. About the project

Neural Interface is a single-page portfolio built around one idea: what if a personal website felt like booting up an AI system? The page opens with a short start-up sequence, then settles into a living background of connected particles that react to the mouse. Skills, projects and testimonials are loaded from the database as you scroll, so the content can change without touching the code.

I wanted a portfolio that is visually memorable but still built on a clean, practical backend, rather than a static page with a few effects on top.

## 2. What it does

### Experience

- A boot-up sequence when the page first loads.
- A particle network drawn on a canvas. The nodes drift, connect to each other and are drawn towards the cursor.
- A custom cursor with a trailing effect, and a soft morphing shape that follows the mouse.
- A dark theme and a light theme, switched with a toggle.
- Scroll-based navigation that highlights the current section, with ripple and magnetic hover effects on buttons.
- Animated counters for headline numbers.
- A responsive layout for phones, tablets and desktops.

### Content

- **Skills.** A skill map with animated progress bars that fill as the section scrolls into view.
- **Projects.** Project cards that can be filtered by category without reloading the page.
- **Testimonials.** Client feedback with star ratings.
- **Contact.** A form with name, email, subject and message. It validates on the page and again on the server, and confirms without a reload.

### Reliability

- If the database or an endpoint is unavailable, the page falls back to built-in sample content instead of showing empty sections.
- The contact endpoint limits each IP address to five messages per hour to reduce spam.

## 3. Tech stack

| Layer | What I used |
|---|---|
| Frontend | HTML5, CSS3, JavaScript, jQuery 3.7, Bootstrap 5.3, HTML canvas |
| Fonts | Orbitron, Rajdhani and Share Tech Mono from Google Fonts |
| Backend | PHP with PDO and prepared statements, JSON endpoints |
| Database | MySQL / MariaDB |
| Local server | XAMPP (or any Apache, PHP and MySQL stack) |

## 4. Folder structure

```
neural-interface/
  index.php              the page
  css/style.css          styles, themes and animations
  js/script.js           canvas, cursor, scroll effects and AJAX calls
  ajax/
    get_projects.php     projects, optionally filtered by category
    get_skills.php       skills
    get_testimonials.php testimonials
    submit_contact.php   contact form handler
  includes/config.php    database connection and shared helpers
  assets/images/         images
  database.sql           schema and sample data
```

## 5. Running it locally

1. Install XAMPP and start Apache and MySQL.
2. Copy the `neural-interface` folder into `htdocs`.
3. Open phpMyAdmin and import `database.sql`. It creates a database called `neural_interface` with four tables and sample data.
4. Check `includes/config.php`. The defaults are user `root` with an empty password, which is what XAMPP uses out of the box.
5. Open the site:

```
http://localhost/neural-interface/
```

## 6. Customising the content

There is no admin panel yet. Skills, projects and testimonials are edited directly in the database through phpMyAdmin, and the page picks up the changes on the next load. Messages from the contact form are stored in the `contacts` table, where `is_read` can be used to track which ones have been dealt with.

The projects, skill percentages and testimonials in the sample data are placeholders. Replace them with your own before using the site.

## 7. Database

There are four tables.

| Table | Purpose |
|---|---|
| `projects` | Title, description, tech stack, image, link and category |
| `skills` | Skill name, percentage, category, icon and colour |
| `testimonials` | Name, role, message and rating |
| `contacts` | Messages from the form, with IP address, timestamp and a read flag |

## 8. Known limitations and next steps

This version is a polished front end on a deliberately simple backend. These are the items I would tackle first before a real launch.

- **No admin panel.** Content is edited in the database directly. A small dashboard for managing projects, skills and messages would be the natural next step.
- **No email notifications.** New messages are saved but nobody is notified.
- **Cross-origin access.** The endpoints currently accept requests from any origin. For a live site, restrict this to your own domain in `includes/config.php`.
- **Rate limiting.** The per-IP limit is a simple first layer. A CAPTCHA would add better protection against automated spam.
- **Motion and performance.** The canvas and cursor effects are lighter on phones because there are fewer particles. A "reduce motion" option for visitors who prefer less animation would improve accessibility.
- **Images.** The `assets/images` folder is empty, so projects and testimonials currently use no photos. Adding screenshots would make the project cards stronger.
- **No automated tests.** Everything was checked by hand.

## 9. Credits

- Bootstrap and jQuery, loaded from the jsDelivr CDN.
- Orbitron, Rajdhani and Share Tech Mono from Google Fonts.
