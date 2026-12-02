import { Routes } from '@angular/router';
import { Step6WelcomeRouting } from './components/step6-welcome-routing/step6-welcome-routing';
import { Step2PersonTable } from './components/step2-person-table/step2-person-table';
import { Step3PersonTable } from './components/step3-person-table/step3-person-table';
import { Step4ForDirective } from './components/step4-for-directive/step4-for-directive';
import { Step5EventBind } from './components/step5-event-bind/step5-event-bind';
import { Step8SimpleDataTableShow } from './components/step8-simple-data-table-show/step8-simple-data-table-show';
import { Step9ComponentOutput } from './components/step9-component-output/step9-component-output';
import { Step10TemplateDrivenForms } from './components/step10-template-driven-forms/step10-template-driven-forms';
import { Step11ReactiveForms } from './components/step11-reactive-forms/step11-reactive-forms';
import { Step12HttpClientService } from './components/step12-http-client-service/step12-http-client-service';
import { Step13UserLogin } from './components/step13-user-login/step13-user-login';
import { RestrictedContentExample } from './components/restricted-content-example/restricted-content-example';


// Guard
import { authGuardGuard } from './shared/guards/auth.guard-guard';
import { Step14GoogleLogin } from './components/step14-google-login/step14-google-login';
import { Step15CreateUser } from './components/step15-create-user/step15-create-user';
import { hasAdminRoleGuard } from './shared/guards/has-admin-role-guard';

export const routes: Routes = [

  { path: 'person-table-example', component: Step2PersonTable },
  { path: 'component-input-example', component: Step3PersonTable },
  { path: 'for-directive-example', component: Step4ForDirective },
  { path: 'event-bind-example', component: Step5EventBind },
  { path: 'welcome', component: Step6WelcomeRouting },
  { path: 'simple-data-table-example', component: Step8SimpleDataTableShow },
  { path: 'component-output-example', component: Step9ComponentOutput },
  { path: 'template-driven-forms', component: Step10TemplateDrivenForms },
  { path: 'reactive-forms', component: Step11ReactiveForms },
  { path: 'http-client-service', component: Step12HttpClientService },
  { path: 'user-login', component: Step13UserLogin },
  { path: 'google-login', component: Step14GoogleLogin },
  {
    path: 'create-user', component: Step15CreateUser,
    canActivate: [authGuardGuard, hasAdminRoleGuard]
  },
  {
    path: 'restricted-content-example',
    component: RestrictedContentExample,
    canActivate: [authGuardGuard]
  },
  { path: '', redirectTo: '/welcome', pathMatch: 'full' }
];
