import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
import {UIRouterUpgradeModule} from '@uirouter/angular-hybrid';
import {UIRouterModule} from '@uirouter/angular';
import {UpgradeModule} from '@angular/upgrade/static';
 import {countryCodeAngularState} from './components/codeMaintenance/countryCode/countryCodeAngular/countryCodeAngularState';
// import {CoreModule} from './core/core.module';

@NgModule({
  imports: [
    BrowserModule,
    UpgradeModule,
    UIRouterUpgradeModule,
    // CountryCodeModule,
    UIRouterModule.forChild({states: [countryCodeAngularState]})
  ],
})
export class AppNgModule {

    constructor(private upgrade: UpgradeModule) {
    }

    public ngDoBootstrap() {
        this.upgrade.bootstrap(document.body, ['app'], {strictDi: false});
    }
}