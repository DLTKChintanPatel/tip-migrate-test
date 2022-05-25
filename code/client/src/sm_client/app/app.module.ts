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

@NgModule({
  imports: [
    BrowserModule,
    HttpClientModule,
    UpgradeModule,
    UIRouterUpgradeModule,
    CommonModule,
    FormsModule,
    ComponentModule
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
    }

    public ngDoBootstrap() {
        this.upgrade.bootstrap(document.body, ['app'], {strictDi: false});
    }
}

