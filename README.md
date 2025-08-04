# Buwan ng Wika 2025 - Filipino Attire Showcase

A beautiful, responsive website for showcasing student photos in Filipino traditional attire during the celebration of Buwan ng Wika (National Language Month).

## 🇵🇭 About This Project

This website celebrates Filipino culture and heritage by providing a platform for students to showcase their traditional Filipino attire. Built with modern web technologies while maintaining simplicity for easy modification by students.

## ✨ Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Photo Gallery**: Beautiful grid layout with filtering options
- **Interactive Modal**: Click on photos for detailed view
- **Photo Submission**: Easy form for students to submit their photos
- **Modern UI**: Built with Bulma CSS framework for a clean, professional look
- **Smooth Animations**: Engaging transitions and hover effects
- **GitHub Pages Ready**: Easy deployment to GitHub Pages

## 🛠️ Technologies Used

- **HTML5**: Semantic markup for accessibility
- **CSS3**: Custom styling with Bulma framework
- **JavaScript**: Interactive functionality and animations
- **Bulma CSS**: Modern CSS framework for responsive design
- **Font Awesome**: Beautiful icons throughout the site

## 🚀 Getting Started

### Prerequisites
- A web browser (Chrome, Firefox, Safari, Edge)
- Basic knowledge of HTML, CSS, and JavaScript (for modifications)
- Git (for version control and GitHub Pages deployment)

### Installation

1. **Clone or Download** this repository
2. **Open** `index.html` in your web browser
3. **Customize** the content as needed

### For GitHub Pages Deployment

1. **Create a GitHub repository** for your project
2. **Upload all files** to the repository
3. **Go to repository Settings** > Pages
4. **Select source**: Deploy from a branch
5. **Choose branch**: main/master
6. **Save** - Your site will be available at `https://yourusername.github.io/repository-name`

## 📁 File Structure

```
Buwan-ng-Wika-2025/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Custom CSS styles
├── js/
│   └── script.js       # JavaScript functionality
├── images/
│   ├── samples/        # Sample student photos
│   └── ...             # Other images (icons, backgrounds)
└── README.md           # This file
```

## 🎨 Customization Guide for Students

### Adding New Students

1. **Open** `js/script.js`
2. **Find** the `sampleStudents` array (around line 3)
3. **Add a new student object**:

```javascript
{
    name: "Your Name",
    grade: "10",
    category: "traditional", // or "modern" or "formal"
    description: "Describe your outfit and what it means to you",
    image: "images/samples/your-photo.jpg",
    date: "2025-08-04"
}
```

### Changing Colors

1. **Open** `css/style.css`
2. **Find** the Filipino theme colors section (around line 300)
3. **Modify** the color values:

```css
:root {
    --filipino-blue: #0052cc;
    --filipino-red: #ff3860;
    --filipino-yellow: #ffdd57;
}
```

### Updating School Information

1. **Open** `index.html`
2. **Find** the school name in the navigation and footer
3. **Replace** with your school's name

### Adding More Photos

1. **Place photos** in the `images/samples/` folder
2. **Update** the student data in `script.js`
3. **Refresh** the page to see changes

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px to 1023px
- **Mobile**: 767px and below

## 🎯 Categories

The website supports three categories of Filipino attire:

1. **Traditional**: Barong Tagalog, Baro't Saya, Terno, etc.
2. **Modern Filipino**: Contemporary interpretations of traditional wear
3. **Formal Wear**: Formal Filipino attire for special occasions

## 🔧 Advanced Customization

### Adding New Sections

1. **Add HTML** in `index.html`
2. **Style** in `css/style.css`
3. **Add functionality** in `js/script.js` if needed

### Integrating with a Backend

The current setup uses local data. To integrate with a backend:

1. **Replace** the `sampleStudents` array with API calls
2. **Modify** the photo submission to send data to your server
3. **Update** the image sources to use your image hosting

### SEO Optimization

1. **Add meta tags** in the `<head>` section
2. **Include** alt attributes for all images
3. **Use** semantic HTML structure

## 🎉 Events and Animations

The website includes several engaging animations:

- **Fade-in animations** for photo cards
- **Smooth scrolling** navigation
- **Hover effects** on interactive elements
- **Modal transitions** for photo viewing
- **Counter animations** for statistics

## 🔒 Best Practices

- **Always test** on multiple devices
- **Optimize images** before uploading (recommended: 800x600px max)
- **Keep file sizes small** for faster loading
- **Use meaningful file names** for photos
- **Backup your work** regularly

## 🤝 Contributing

Students and teachers are welcome to contribute:

1. **Fork** the repository
2. **Create** a feature branch
3. **Make** your changes
4. **Test** thoroughly
5. **Submit** a pull request

## 📞 Support

If you need help:

1. **Check** this README first
2. **Ask** your teacher or IT coordinator
3. **Search** online for HTML/CSS/JavaScript tutorials
4. **Experiment** with small changes first

## 🏆 Credits

- **Bulma CSS**: [https://bulma.io](https://bulma.io)
- **Font Awesome**: [https://fontawesome.com](https://fontawesome.com)
- **Google Fonts**: [https://fonts.google.com](https://fonts.google.com)
- **Design inspiration**: Filipino cultural elements and modern web design

## 📄 License

This project is open source and available for educational use. Feel free to modify and distribute for educational purposes.

---

**Made with ❤️ for Filipino students celebrating their heritage during Buwan ng Wika 2025**

*"Ang hindi marunong lumingon sa pinanggalingan ay hindi makararating sa paroroonan."* - Dr. José Rizal
