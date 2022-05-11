import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
// import {UIRouterUpgradeModule} from '@uirouter/angular-hybrid';
import {UpgradeModule} from '@angular/upgrade/static';
// import {CoreModule} from './core/core.module';

@NgModule({
  imports: [
    BrowserModule,
    UpgradeModule,
  ],
})
export class AppNgModule {

    constructor(private upgrade: UpgradeModule) {
      console.log(upgrade)
    }

    public ngDoBootstrap() {
        this.upgrade.bootstrap(document.body, ['app'], {strictDi: false});
    }
}