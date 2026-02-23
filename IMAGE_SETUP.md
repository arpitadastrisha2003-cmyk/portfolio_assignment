# Image Setup Guide for Portfolio

## How to Add Images

### Step 1: Add Images to Your Project
1. Create a folder named `images` inside the `public` folder if it doesn't exist:
   ```
   portfolio-website/public/images/
   ```

2. Add your images to this folder:
   - `profile.jpg` — Your profile/headshot image (recommended: 300x400px or 1:1.33 aspect ratio)
   - `project1.jpg`, `project2.jpg`, `project3.jpg` — Project thumbnails
   - Any other images you want to use

### Step 2: Reference Images in Code

Images in the `public` folder can be referenced with absolute paths starting with `/`:

**Example in React components:**
```jsx
<img src="/images/profile.jpg" alt="Profile" />
<img src="/images/project1.jpg" alt="Project 1" />
```

### Step 3: Current Implementation

#### Home Section
- **Image Path:** `/images/profile.jpg`
- **Size:** 280x380px (with fallback to logo192.png)
- **Location:** `src/components/Home.js`
- **Fallback:** If `profile.jpg` is not found, it will show the default logo

#### How to Add Images to Other Components

**For Projects Section (`src/components/Projects.js`):**
```jsx
<div className="project">
  <img src="/images/project1.jpg" alt="Project 1" />
  <h3>Project 1</h3>
  <p>Description of project 1.</p>
  <a href="#" className="btn btn-red">View Project</a>
</div>
```

**For Skills Section (`src/components/Skills.js`):**
```jsx
<div className="skill">
  <img src="/images/skill-icon.png" alt="Skill" style={{width: '60px', height: '60px'}} />
  <h3>HTML</h3>
  <p>Proficient in semantic HTML5.</p>
</div>
```

### Step 4: Recommended Image Sizes

- **Profile Image:** 300x400px (portrait, for hero section)
- **Project Thumbnails:** 400x300px or 600x400px (landscape)
- **Skill Icons:** 60x60px (square, for skill cards)
- **File Format:** JPG for photos, PNG for icons/graphics

### Step 5: How to Add Images Without Coding

If you don't want to code, simply:
1. Navigate to `C:\Users\arpit\OneDrive\Desktop\project\portfolio-website\public\images\`
2. Add your image files (e.g., `profile.jpg`)
3. The site will automatically use them if referenced correctly in the code

### Current Image Paths in Use
- Profile: `/images/profile.jpg` (Home section)
- Fallback: `/logo192.png` (if profile image not found)

### To Test
1. Add `profile.jpg` to `public/images/` folder
2. Restart the dev server: `npm start`
3. Refresh your browser
4. The profile image should now appear in the hero section

### Image Optimization Tips
- Use optimized/compressed images to reduce load time
- Use appropriate file formats (JPG for photos, PNG for icons)
- Name images descriptively (e.g., `arpita-profile.jpg` instead of `img1.jpg`)
