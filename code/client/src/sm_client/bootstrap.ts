'use strict';
import appModule from './app/app';
import {AppNgModule} from './app/app.module';
import 'core-js/es/reflect';
import 'core-js/stable/reflect';
import 'core-js/features/reflect';
import angular from 'angular';
import './app/common/html/template';
import {platformBrowserDynamic} from '@angular/platform-browser-dynamic';
import {setAngularJSGlobal} from '@angular/upgrade/static';
import {UpgradeModule} from '@angular/upgrade/static';

/*
 * As we are using ES6 with Angular 1.x we can't use ng-app directive
 * to bootstrap the application as modules are loaded asynchronously.
 * Instead, we need to bootstrap the application manually
 */


var container = document.getElementById('app-container');
var noAngularDOM;


// angular.element(document).ready(() => {
//   angular.bootstrap(container, [appModule.name]), {
//       strictDi: true
//   };
// });

platformBrowserDynamic().bootstrapModule(AppNgModule).catch(err => console.log(err));

//   platformBrowserDynamic().bootstrapModule(AppNgModule).then(platformRef => {
//   const upgrade = platformRef.injector.get(UpgradeModule) as UpgradeModule;
//   upgrade.bootstrap(document.body, [appModule.name], {strictDi: true});
// });

export function __unload(){
    container = document.getElementById('app-container');
    container.remove();
    document.body.appendChild(noAngularDOM.cloneNode(true));
}
