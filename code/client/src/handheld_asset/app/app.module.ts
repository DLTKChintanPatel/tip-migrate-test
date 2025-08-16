import { NgModule, APP_INITIALIZER } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';
import { UIRouterModule } from '@uirouter/angular';

import { AppComponent } from './app.component';
import { handheldAssetState } from './app.state';
import { RestService } from './common/dataservice/restService.service';
import { DataService } from './common/dataservice/dataService.service';
import { UserService } from './common/user/user.service';
import { AttachmentBarComponent } from './components/attachmentBar/attachmentBar.component';
import { StartFromPipe } from './common/pipes/startFrom.pipe';

function initializeApp(restService: RestService) {
  return () => {
    restService.setBaseUrl('http://localhost:8080');
    restService.setApiPath('/TipQAWeb/');
  };
}

@NgModule({
  declarations: [
    AppComponent,
    AttachmentBarComponent,
    StartFromPipe
  ],
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    UIRouterModule.forRoot({
      states: [
        handheldAssetState
      ],
      useHash: true
    })
  ],
  providers: [
    RestService,
    DataService,
    UserService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [RestService],
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useValue: {
        intercept: (req: any, next: any) => {
          const modifiedReq = req.clone({
            setHeaders: {
              'Accept': 'application/json',
              'Content-Type': 'application/json'
            }
          });
          return next.handle(modifiedReq);
        }
      },
      multi: true
    },
    provideHttpClient(withInterceptorsFromDi())
  ],
  bootstrap: [AppComponent]
})
export class HandheldAssetAppModule { }