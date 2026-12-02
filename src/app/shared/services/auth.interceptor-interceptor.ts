import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpInterceptor } from '@angular/common/http';


@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<unknown>, next: HttpHandler) {
    const authToken = localStorage.getItem("access_token");

    if (!authToken) {
      return next.handle(request);
    }

    const authRequest = request.clone({
      headers: request.headers.set('Authorizaiton', 'Bearer ' + authToken)
    })

    return next.handle(authRequest);
  }
}
