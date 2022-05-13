import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
import {UIRouterUpgradeModule} from '@uirouter/angular-hybrid';
import {UIRouterModule} from '@uirouter/angular';
import {UpgradeModule} from '@angular/upgrade/static';
 import {countryCodeAngularState} from './components/codeMaintenance/countryCode/countryCodeAngular/countryCodeAngularState';
 import {countryCodeListState} from './components/codeMaintenance/countryCode/countryCodeList/countryCodeListState';
 import {CountryCodeList} from './components/codeMaintenance/countryCode/countryCodeList/countryCodeList.component';
 import {GridComponent} from './components/grid/gridAngular/grid.component';
 import {DxDataGridModule} from 'devextreme-angular';
// import {CoreModule} from './core/core.module';

@NgModule({
  imports: [
    BrowserModule,
    UpgradeModule,
    UIRouterUpgradeModule,
    DxDataGridModule,
    // CountryCodeModule,
    UIRouterModule.forChild({states: [countryCodeAngularState, countryCodeListState]})
  ],
  declarations: [GridComponent, CountryCodeList]
})

export class AppNgModule {

    constructor(private upgrade: UpgradeModule) {
    }

    public ngDoBootstrap() {
        this.upgrade.bootstrap(document.body, ['app'], {strictDi: false});
    }
}

