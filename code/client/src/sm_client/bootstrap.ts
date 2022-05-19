'use strict';
import appModule from './app/app';
import {AppNgModule} from './app/app.module';
import angular from 'angular';
import { UIRouter, UrlService } from '@uirouter/core';
import './app/common/html/template';
import './allModules';
import {platformBrowserDynamic} from '@angular/platform-browser-dynamic';
import {setAngularJSGlobal} from '@angular/upgrade/static';
import "summernote/dist/summernote.min.js";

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
appModule.config([ '$urlServiceProvider', ($urlService: UrlService) => $urlService.deferIntercept() ]);

setAngularJSGlobal(angular)
platformBrowserDynamic().bootstrapModule(AppNgModule)
.then(platformRef => {
    // Intialize the Angular Module
    // get() the UIRouter instance from DI to initialize the router
    const urlService: UrlService = platformRef.injector.get(UIRouter).urlService;
  
    // Instruct UIRouter to listen to URL changes
    urlService.listen();
    urlService.sync();
})
.catch(err => console.log(err));

//   platformBrowserDynamic().bootstrapModule(AppNgModule).then(platformRef => {
//   const upgrade = platformRef.injector.get(UpgradeModule) as UpgradeModule;
//   upgrade.bootstrap(document.body, [appModule.name], {strictDi: true});
// });

export function __unload(){
    container = document.getElementById('app-container');
    container.remove();
    document.body.appendChild(noAngularDOM.cloneNode(true));
}
