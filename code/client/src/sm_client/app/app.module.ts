import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
import {UIRouterUpgradeModule} from '@uirouter/angular-hybrid';
import {UpgradeModule} from '@angular/upgrade/static';
import { FormsModule } from '@angular/forms';
import { ComponentModule } from './components/components.module';
import { commonAJSProviders, rootScopeProvider, sharedAJSProviders } from './common/ajs-upgraded-providers';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { httpInterceptorProviders} from './common/dataservice/http-interceptor-providers'
import { ModalModule } from 'ngx-bootstrap/modal';
import { setTheme } from 'ngx-bootstrap/utils';
import { MessageDialogBoxAngularModule } from './components/messageDialogBoxAngular/messageDialogBoxAngular.module';

@NgModule({
  imports: [
    BrowserModule,
    HttpClientModule,
    UpgradeModule,
    UIRouterUpgradeModule,
    CommonModule,
    FormsModule,
    ComponentModule,
    MessageDialogBoxAngularModule,
    ModalModule.forRoot(),
  ],
  providers: [
    rootScopeProvider, 
    ...commonAJSProviders,
    ...sharedAJSProviders,
    httpInterceptorProviders
  ]
})

export class AppNgModule {

    constructor(private upgrade: UpgradeModule) {
      setTheme("bs3");
    }

    public ngDoBootstrap() {
        this.upgrade.bootstrap(document.body, ['app'], {strictDi: false});
    }
}

