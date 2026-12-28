<div align="center">

**ANGULAR DATA BINDING　 /　 🟢 BEGINNER ASSIGNMENT**

# 🪪 Employee Profile Card

Edit an employee’s details and watch the profile change as you type.

[**View source code ↗**][source]　 ·　 [Live preview](#live-preview)　 ·　 [Six bindings](#six-bindings)　 ·　 [Practice](#practice)

</div>

---

## Live preview

Imagine you’re preparing a profile for a new teammate. Enter **Asha Rao**, choose her role and department, then increase her starting salary once. Here’s what her card could look like.

<div align="center">

<table>
  <tr>
    <td colspan="2" align="center">
      <br>
      <strong>Asha Rao</strong><br>
      Software Developer · Engineering<br>
      <br>
      🟢 <strong>Active</strong>　 ·　 EMP-2026-6718
      <br><br>
    </td>
  </tr>
  <tr>
    <td align="center"><sub>EMAIL ADDRESS</sub><br>asha@example.com</td>
    <td align="center"><sub>SALARY</sub><br><strong>₹25,000</strong></td>
  </tr>
</table>

<sub>Sample profile · The app generates an ID when the page opens.</sub>

</div>

### Try three small changes

| Change in the editor | What to watch in the preview |
| --- | --- |
| ✍️ Shorten **Asha Rao** to **Asha** | The heading and name row change together as you type. |
| 🏢 Choose **Project Manager** | The job title changes while the department stays the same. |
| 🔴 Click **Active** | The status changes to **Inactive** and the text turns red. |

The editor and preview share the same employee details. Every change appears immediately, without a Submit button or a page refresh.

## Salary controls

<div align="center">

| Minimum | Starting salary | Per click | Maximum |
| :---: | :---: | :---: | :---: |
| ₹0 | **₹20,000** | ± ₹5,000 | ₹2,00,000 |

</div>

The salary field is read-only. Each click updates the field, the salary summary, and the profile card together.

- At **₹0**, the decrease button becomes unavailable.
- At **₹2,00,000**, the increase button becomes unavailable.

> [!TIP]
> Starting at ₹20,000, click decrease four times. The card should show a salary of zero, even though an empty name displays **Not Provided**. Zero is a valid salary in this exercise.

## Reset and refresh

| Action | Employee ID | Other details |
| --- | --- | --- |
| **Generate New ID** | Generates a random ID | Keeps your edits |
| **Reset** | Restores the first ID from this session | Clears the editable fields and restores ₹20,000 and Active status |
| **Refresh the page** | Generates an ID on startup | Starts a fresh profile |

The app keeps changes in memory for the current page session. Each ID combines the current year with four random digits, so an ID can repeat.

## Six bindings

Follow one interaction at a time to see how Angular connects the editor to the card.

| Binding | Where to look | What it does |
| --- | --- | --- |
| **Interpolation** | Profile heading | Displays the employee’s name. |
| **Property** | Salary buttons | Disables a button when the salary reaches its limit. |
| **Event** | Generate New ID | Responds to a click by generating an ID. |
| **Two-way** | Name input | Typing updates the profile, and resetting clears the input. |
| **Class** | Status button | Switches the button’s appearance between Active and Inactive. |
| **Style** | Status in the preview | Changes the text color to green or red. |

## Practice

<details>
<summary><strong>01　✍️　Check the live preview</strong></summary>

- [ ] Enter a name and check both the heading and the name row.
- [ ] Enter an email address, then clear it. Look for **Not Provided**.
- [ ] Choose a designation and department. Change one and verify the other stays the same.

</details>

<details>
<summary><strong>02　💰　Test both salary limits</strong></summary>

- [ ] Reset the profile and confirm the salary starts at ₹20,000.
- [ ] Decrease four times. Check that the decrease button is disabled at ₹0.
- [ ] Reset again and increase 36 times. Check that the increase button is disabled at ₹2,00,000.

</details>

<details>
<summary><strong>03　🔄　Check what Reset remembers</strong></summary>

- [ ] Note the first employee ID, then select **Generate New ID**.
- [ ] Enter a name, choose a department, and switch the status to Inactive.
- [ ] Select **Reset**. Confirm the first ID returns and the status changes to Active.
- [ ] Check that the department shows **Not Selected** and the name row shows **Not Provided**.

</details>

---

<div align="center">

**Employee Profile Card**　 ·　 Angular Components & Data Binding

[Explore the source on GitHub ↗][source]　 ·　 [Back to the preview ↑](#live-preview)

</div>

[source]: https://github.com/vinayakmishra4/Angluar-JS/tree/main/Assigment/Databinding-Assigment/Beginner-Employee-Profile-Card/src
