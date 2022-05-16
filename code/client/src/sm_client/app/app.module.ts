import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
import {UIRouterUpgradeModule} from '@uirouter/angular-hybrid';
import {UIRouterModule} from '@uirouter/angular';
import {UpgradeModule} from '@angular/upgrade/static';
import { FormsModule } from '@angular/forms';
 import {countryCodeAngularState} from './components/codeMaintenance/countryCode/countryCodeAngular/countryCodeAngularState';
 import {countryCodeListState} from './components/codeMaintenance/countryCode/countryCodeList/countryCodeListState';
 import {CountryCodeList} from './components/codeMaintenance/countryCode/countryCodeList/countryCodeList.component';
 import {DxDataGridModule, DxCheckBoxModule} from 'devextreme-angular';
 import {GridComponent} from './components/grid/gridAngular/grid.component';
 import { CountryCodeQuery } from './components/codeMaintenance/countryCode/countryCodeQuery/countryCodeQuery.component';
 import {countryCodeQueryState} from './components/codeMaintenance/countryCode/countryCodeQuery/countryCodeQueryState';
import { CountryCodeFormView } from './components/codeMaintenance/countryCode/countryCodeFormView/countryCodeFormView.component';
import { countryCodeFormViewState } from './components/codeMaintenance/countryCode/countryCodeFormView/countryCodeFormViewState';
// import {CoreModule} from './core/core.module';

@NgModule({
  imports: [
    BrowserModule,
    UpgradeModule,
    UIRouterUpgradeModule,
    FormsModule,
    DxDataGridModule,
    DxCheckBoxModule,
    // CountryCodeModule,
    UIRouterModule.forChild({states: [
      countryCodeAngularState, 
      countryCodeListState, 
      countryCodeQueryState,
      countryCodeFormViewState
    ]})
  ],
  declarations: [GridComponent, CountryCodeList, CountryCodeQuery, CountryCodeFormView]
})

export class AppNgModule {

    constructor(private upgrade: UpgradeModule) {
    }

    public ngDoBootstrap() {
        this.upgrade.bootstrap(document.body, ['app'], {strictDi: false});
    }
}

