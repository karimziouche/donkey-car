import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { catchError, throwError } from 'rxjs';
import { API_URL, TOKEN_KEY } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem(TOKEN_KEY);
  const addToken = !!token && req.url.startsWith(API_URL) && !req.url.endsWith('/login_check');

  if (!addToken) {
    return next(req);
  }

  const authReq = req.clone({ setHeaders: { Authorizatioin: `Bearer ${token}` } });

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
        return next(req);
      }
      return throwError(() => error);
    }),
  );
};
