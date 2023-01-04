import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { InterceptorService } from './interceptorService.service'

/** Http interceptor providers in outside-in order */
export const httpInterceptorProviders = [
  { provide: HTTP_INTERCEPTORS, useClass: InterceptorService, multi: true },
];
