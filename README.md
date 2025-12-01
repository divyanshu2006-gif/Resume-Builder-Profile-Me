🧩 pRoFiLeMe – The Modern Resume Builder


pRoFiLeMe is a sleek, intuitive, and powerful resume builder designed to help you craft your professional story effortlessly.

Built with a modern tech stack including React, TypeScript, and Tailwind CSS, it provides a seamless live preview experience, allowing you to see your changes in real-time.

Choose from a wide array of beautifully designed templates, customize your content, and download a pixel-perfect PDF in seconds.



✨ Key Features

📄 20+ Professional Templates: From classic and minimalist to creative and modern, including designs with profile photos.

👁️ Instant Live Preview: See your resume update in real-time as you edit.

🖨️ Smart PDF Export: Download a pixel-perfect PDF; choose multi-page flow or single-page scaling.

🎨 Dynamic & Interactive UI: Built with Framer Motion for smooth animations.

✏️ Comprehensive Sections: Includes Personal Info, Experience, Education, Skills, Projects, Certifications, Languages, and more.

💾 Persistent State: Automatically saves your data — no sign-up required.

📱 Fully Responsive Design: Works beautifully on desktop, tablet, and mobile devices.

🛠️ Tech Stack
Category	Technology
Frontend	React + Vite
Language	TypeScript
Styling	Tailwind CSS
Routing	React Router
State Management	Context API + useReducer
Animations	Framer Motion
Icons	Lucide React
🚀 Getting Started

Follow these steps to set up the project locally for development and testing.

✅ Prerequisites

Make sure you have the following installed:

Node.js (v18.x or higher recommended)
Download: https://nodejs.org

Verify:

node -v
npm -v


Git
Download: https://git-scm.com/downloads

Verify:

git --version


npm (comes with Node.js) or yarn
Verify:

npm -v
yarn -v   # if using yarn

⚙️ Installation & Setup

Clone the repository

git clone https://github.com/your-username/resume-builder.git
cd resume-builder


Install dependencies

# Using npm
npm install
# OR using yarn
yarn install


Verify installation
Ensure node_modules folder exists. If not, reinstall dependencies.

Run the development server

# Using npm
npm run dev
# OR using yarn
yarn dev


Open the app in your browser
Visit: http://localhost:5173

If the default port is busy, Vite will suggest the next available port (like 5174).

Optional: Open project in VS Code

code .


Allows you to edit files and see live updates instantly.

Troubleshooting

Port already in use: Stop other Node processes or change the port in vite.config.ts.

npm run dev fails: Remove node_modules and reinstall:

rm -rf node_modules
npm install


Optional: Build for production

npm run build


Generates a dist folder with production-ready files.

📂 Project Structure
/src
|-- /assets
|   |-- /img
|
|-- /components
|   |-- /sections        # Form section components (PersonalInfo, Experience, etc.)
|   |-- /templates       # All 20+ resume template components
|   |-- Header.tsx
|   |-- ResumeForm.tsx
|   |-- ResumePreview.tsx
|   `-- TemplateSelector.tsx
|
|-- /context             # Global state (resume data, template choice)
|-- /hooks               # Custom hooks (useResume, useTemplate)
|-- /lib                 # Type definitions & initial data
|-- /pages               # Pages (Home, Builder)
|-- App.tsx
`-- main.tsx

📄 License

This project is licensed under the MIT License — see the LICENSE file for details.

👨‍💻 Author

Made with ❤️ by Mayank Mehra