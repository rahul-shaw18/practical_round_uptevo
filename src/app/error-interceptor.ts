import { catchError, throwError } from 'rxjs';
import { HttpInterceptorFn } from '@angular/common/http';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      console.error(error);
      return throwError(() => error);
    })
  );
};
