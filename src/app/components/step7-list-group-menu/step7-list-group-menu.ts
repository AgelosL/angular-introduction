import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UserService } from '../../shared/services/user.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-step7-list-group-menu',
  styleUrl: './step7-list-group-menu.css',
  templateUrl: './step7-list-group-menu.html',
})

export class Step7ListGroupMenu {
  userService = inject(UserService);

  menu = [
    { text: "Step 2 Person Table", RouterLink: "person-table-example" },
    { text: "Step 3 Component Input", RouterLink: "component-input-example" },
    { text: "Step 4 @For Directive", RouterLink: "for-directive-example" },
    { text: "Step 5 Event Bind", RouterLink: "event-bind-example" },
    { text: "Step 8 Simple Data Table", RouterLink: "simple-data-table-example" },
    { text: "Step 9 Component Output", RouterLink: "component-output-example" },
    { text: "Step 10 Template Driven Forms", RouterLink: "template-driven-forms" },
    { text: "Step 11 Reactive Forms", RouterLink: "reactive-forms" },
    { text: "Step 12 Http Client Service", RouterLink: "http-client-service" },
    { text: "Step 13 User Login", RouterLink: "user-login" },
    { text: "Step 14 Google Login", RouterLink: "google-login" },
    { text: "Step 15 Create User", RouterLink: "create-user" },
    { text: "Restricted Content", RouterLink: "restricted-content-example" },
  ]

  hasAdminRole() {
    return this.userService.hasAdminRole()
  }
}
