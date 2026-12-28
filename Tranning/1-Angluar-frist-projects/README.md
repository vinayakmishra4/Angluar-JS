# 🅰️ Creating the Angular Project

How does a project folder become a page in your browser? Follow **Ekart** from the first files Angular CLI creates to the moment the welcome heading appears.

📘 **[Read the step-by-step Word guide][guide]**　 · 　📂 **[Explore the Angular source files][source]**

## 🛠️ Create the workspace

1. **Prepare your tools.** Install a compatible version of Node.js with npm, then install Angular CLI. Open a terminal in the folder where you want to keep the project.
2. **Choose the project settings.** Create an Angular application with routing and CSS. Select the NgModule architecture to follow the Ekart example.
3. **Let the CLI finish setup.** It creates the workspace, generates the starter application and installs the packages the project needs.
4. **Preview the application.** Open the new project folder, start the development server and follow the local address printed in the terminal. Save an edit to the welcome page and watch the browser update.

> [!NOTE]
> This lesson follows an **NgModule-based** project. If your project uses standalone components, its startup files and naming conventions may differ.

## 🧭 Find the file you need

| What do you want to change? | Where to look | What it controls |
| --- | --- | --- |
| Browser tab title | **src/index.html** | The host document and its page title |
| Welcome heading text | **src/app/app.component.ts** | The title value available to the template |
| Heading position on the page | **src/app/app.component.html** | The order and structure of visible elements |
| Heading colour | **src/app/app.component.css** | Styles for the root component |
| Default font across Ekart | **src/styles.css** | Styles shared across the application |
| Page shown for a particular URL | **src/app/app-routing.module.ts** | The routes that connect URLs to components |

## 🚀 Follow the startup sequence

**Browser → Application entry point → Root module → Root component → Welcome page**

1. The browser loads **index.html**, which contains the host element for the application.
2. The compiled JavaScript from **main.ts** starts Angular and loads **AppModule**. Angular calls this startup process *bootstrapping*.
3. **app.module.ts** brings together browser support and routing, then identifies **AppComponent** as the starting component.
4. Angular matches the component’s selector to the host element. It renders the template with the component’s data and applies the styles.
5. When a route matches the current URL, Angular displays the selected component at the **router outlet**. A header above the outlet can stay visible as the page changes.

## 🔎 Trace the Ekart welcome heading

Open the [source folder][source] and find the title property in **app.component.ts**. Then look for the place where **app.component.html** displays that value. Angular calls this connection *interpolation*.

The lesson’s example shows **Tranning-Angular-ekart** in blue with **Welcome to Ekart** underneath. The component supplies the title, the template places the two lines on the page, and the stylesheet centres them.

> [!TIP]
> If the page looks empty, check whether the root template contains only a router outlet. With no matching route, the outlet has no page to display. A heading above the outlet makes the root template visible even before you add routes.

## 📁 Understand the workspace files

The [source folder][source] contains the application itself. Move up one level in the repository to find the project configuration.

| File | Why it matters |
| --- | --- |
| **angular.json** | Tells Angular CLI how to serve, build and test the project. |
| **package.json** | Lists dependencies and named tasks for the project. |
| **package-lock.json** | Records the package versions npm resolved so others can reproduce the installation. |
| **tsconfig.json** | Defines shared TypeScript compiler settings. |

## ✅ Check your understanding

- [ ] I can explain what Angular CLI creates and what the development server does.
- [ ] I can trace the application from **main.ts** to the root component.
- [ ] I can change the welcome heading and the browser tab title independently.
- [ ] I can explain why a router outlet might be empty.

[guide]: https://github.com/vinayakmishra4/Angluar-JS/blob/main/Documentation/3.Creating%20the%20Angular%20project.docx
[source]: https://github.com/vinayakmishra4/Angluar-JS/tree/main/Tranning/1-Angluar-frist-projects/src
