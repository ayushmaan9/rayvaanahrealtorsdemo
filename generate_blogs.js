const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'blog_data.json');
const templatePath = path.join(__dirname, 'public', 'blogs', 'template.html');
const outputDir = path.join(__dirname, 'public', 'blogs', 'posts');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const blogs = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const template = fs.readFileSync(templatePath, 'utf8');

blogs.forEach(blog => {
    let html = template
        .replace(/{{TITLE}}/g, blog.title)
        .replace(/{{CATEGORY}}/g, blog.category)
        .replace(/{{IMAGE}}/g, blog.image)
        .replace(/{{CONTENT}}/g, blog.content);

    fs.writeFileSync(path.join(outputDir, `${blog.slug}.html`), html);
    console.log(`Generated: ${blog.slug}.html`);
});