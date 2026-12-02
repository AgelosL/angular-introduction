import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { HttpClient } from '@angular/common/http';
import { IRole } from '../interfaces/user.interface';

export const hasAdminRoleGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService)
  const router = inject(Router)

  const userRoles: IRole[] | undefined = userService.user()?.roles;

  const hasPermission = userRoles?.some((r: IRole) => r.role === "ADMIN" && r.active)

  if (userService.user() && hasPermission) return true;

  return router.navigate(['restricted-content-example']);
};
