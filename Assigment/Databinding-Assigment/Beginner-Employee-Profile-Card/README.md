<div align="center">

# Employee Profile Card

**🟢 Beginner Assignment · Angular Data Binding**

Type a name, adjust a salary, and watch one employee profile update as you go.

[**View source code ↗**][source] · [Run locally](#run-locally) · [Try the demo](#try-the-demo) · [Test checklist](#test-checklist)

</div>

---

## The assignment

Build an employee editor with a live profile card below it.
A change in the editor should appear in the preview immediately, without a Submit button.

The key question is simple. **How can several parts of a page stay in sync when one value changes?**

In this project, the editor and preview share the same component properties.
For example, one salary change updates the read-only field, the salary summary, and the profile card.

| At a glance | Project details |
| --- | --- |
| Level | Beginner |
| Focus | Components and six forms of Angular binding |
| Tools | Angular, TypeScript, HTML, CSS |
| Form controls | Template-driven bindings with `FormsModule` |
| Data storage | In memory for the current page session |

## Try the demo

Start with a fresh page and note the employee ID at the top.

1. Enter **Asha Rao** and watch the preview heading change as you type.
2. Enter **asha@example.com** in the email field.
3. Choose **Software Developer** and **Engineering**.
4. Increase the salary once.
5. Click **Active** to switch the employee to **Inactive**.

### Example profile

| Field | What the preview shows |
| --- | --- |
| Employee ID | EMP-2026-6718 (example) |
| Name | Asha Rao |
| Email | asha@example.com |
| Designation | Software Developer |
| Department | Engineering |
| Salary | ₹25000 |
| Status | 🔴 Inactive |

Now select **Generate New ID**, then **Reset**.
Compare the ID with the one you noted when the page opened.

> [!TIP]
> Reset brings back the first ID from this session. Reloading the page starts a new session and generates an ID again.

## Run locally

Use the complete Angular workspace with Node.js and npm installed.
Choose a Node.js version compatible with the Angular version in the workspace.

1. Open the [project on GitHub][project] and download or clone the repository.
2. Find the Employee Profile Card assignment.
3. Open a terminal in the Angular workspace containing `angular.json` and `package.json`.
4. Install the dependencies and start the development server.

```bash
npm install
npx ng serve --open
```

The browser should open the development address printed in the terminal.
Use **Ctrl+C** to stop the server.

> [!IMPORTANT]
> The [source folder][source] contains the application code. Running the commands requires the surrounding Angular workspace.

## Six bindings in one card

| Binding | Example from the template | What it does |
| --- | --- | --- |
| Interpolation | `{{ employeeSalary }}` | Prints the current salary in the preview. |
| Property | `[value]="employeeId"` | Keeps the read-only ID field in sync. |
| Event | `(click)="increaseSalary()"` | Calls a method when the user clicks. |
| Two-way | `[(ngModel)]="employeeName"` | Keeps the text input and component property in sync. |
| Class | `[class.active]="isEmployeeActive"` | Applies the active class to the status button. |
| Style | `[style.color]="isEmployeeActive ? 'green' : 'red'"` | Changes the preview status text color. |

### Follow one change

This shortened example connects a text input to the preview heading.
Both elements refer to `employeeName`.

```html
<input id="name" type="text" [(ngModel)]="employeeName" />
<h3>{{ employeeName || "Employee Name" }}</h3>
```

- Typing changes the value of `employeeName`.
- The heading displays that value immediately.
- Clearing the input restores the heading **Employee Name**.
- Resetting the component clears the input through the same binding.

The read-only salary works differently. Only the buttons change its value, so the input uses property binding.

## Employee rules

### Salary limits

| Setting | Value |
| --- | ---: |
| Starting salary | ₹20,000 |
| Increase or decrease per click | ₹5,000 |
| Minimum | ₹0 |
| Maximum | ₹2,00,000 |

The template disables the relevant button at each limit.
The component also enforces both limits inside the salary methods.

| Starting value | Action | Result | Disabled control |
| ---: | --- | ---: | --- |
| ₹5,000 | Decrease once | ₹0 | Decrease |
| ₹20,000 | Increase once | ₹25,000 | Neither |
| ₹1,95,000 | Increase once | ₹2,00,000 | Increase |

### Employee ID

The component generates an ID when the page opens.
Each ID combines the prefix `EMP`, the current year, and four random digits.

The number can repeat. This format is suitable for a practice profile where no employee records are saved.

### Status and reset

The button and preview both read `isEmployeeActive`.
The text identifies the status even when the reader cannot distinguish the colors.

| Action | Expected result |
| --- | --- |
| Click **Active** | The status changes to 🔴 Inactive. |
| Click **Inactive** | The status returns to 🟢 Active. |
| Click **Reset** | The original ID, ₹20,000 salary, and Active status return. |

Reset also clears the name, email, designation, and department.
The preview shows **Not Provided** for empty text fields and **Not Selected** for empty dropdowns.

## Source guide

Start in the [source folder][source]. The paths below are relative to `src/`.

| File or directory | What to look for |
| --- | --- |
| `main.ts` | Application startup |
| `app/app.module.ts` | Component declarations and the import of `FormsModule` |
| `app/app.component.html` | Page layout and child components |
| `app/header/` | Application title |
| `app/main-content/main-content.component.ts` | Profile values, salary limits, ID generation, and reset |
| `app/main-content/main-content.component.html` | Inputs, events, dropdowns, and the live preview |
| `app/main-content/main-content.component.css` | Input layout, buttons, and responsive rules |
| `app/footer/` | Footer title and year |
| `styles.css` | Page-wide styles |

<details>
<summary><strong>Explore the component methods</strong></summary>

| Method | Responsibility |
| --- | --- |
| `ngOnInit()` | Generates and remembers the first ID. |
| `generateEmployeeId()` | Assigns a random employee ID. |
| `increaseSalary()` | Adds one step up to the maximum. |
| `decreaseSalary()` | Removes one step down to zero. |
| `toggleEmployeeStatus()` | Reverses the active flag. |
| `resetEmployeeDetails()` | Restores the initial profile. |

</details>

## Test checklist

Use a fresh page for each salary test so the starting amount is ₹20,000.

- [ ] Confirm the editor and preview show the same employee ID.
- [ ] Type a name and check both the heading and the detail row.
- [ ] Clear the name and check that the fallback text returns.
- [ ] Change both dropdowns and check their preview values.
- [ ] Decrease four times and confirm the button disables at zero.
- [ ] Increase 36 times and confirm the button disables at ₹2,00,000.
- [ ] Toggle the status twice and check the label and color each time.
- [ ] Generate another ID, edit the profile, and reset it.
- [ ] Confirm the first ID returns and all editable fields clear.

---

**Angular Data Binding** · Beginner Assignment · [Browse the Employee Profile Card source][source]

[source]: https://github.com/vinayakmishra4/Angluar-JS/tree/main/Assigment/Databinding-Assigment/Beginner-Employee-Profile-Card/src
[project]: https://github.com/vinayakmishra4/Angluar-JS
