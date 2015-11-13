'use strict';

import angular from 'angular';
import 'angular-sanitize';
import 'angular-ui';
import ngNewRouter from 'angular/router';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';
import $log from 'hlog';
import * as HomeModule from './components/home/home.module';
import * as MenuModule from './components/menu/menu.module';
import * as SupRateHistoryModule from './components/supRateHistory/supRateHistory.module';
import { default as servicesModuleName } from './services/data.services'

// CSS
import '../css/app.css!';
import 'DevExpress/bower-devextreme/css/dx.common.css!';
import 'DevExpress/bower-devextreme/css/dx.light.css!';

let mainModule = angular.module('tiptechqa', [
  'ngNewRouter', 
  'ngSanitize', 
  'ui.bootstrap', 
  'dx',
  servicesModuleName])
    .config(['$componentLoaderProvider', SetTemplatesPath])
    .controller('AppController', ['$router', AppController])
    .service('HomeService', HomeModule.svc)
    .controller('HomeController', HomeModule.ctrl)
    .service('MenuService', MenuModule.svc)
    .controller('MenuController', MenuModule.ctrl)
    .service('SupRateHistoryService', SupRateHistoryModule.svc)
    .controller('SupRateHistoryController', SupRateHistoryModule.ctrl);

$log.info(angular.version);

function SetTemplatesPath ($componentLoaderProvider) {
  $componentLoaderProvider.setTemplateMapping(name => `app/components/${name}/${name}.html`);
}

function AppController ($router) {
  $router.config([
    { path: '/', redirectTo: '/home' },
    { path: '/home', component: { menu: 'menu', detail: 'home' }, as: 'home'},
    { path: '/supRateHistory', component: { menu: 'menu', detail: 'supRateHistory' }, as: 'supRateHistory' }
  ]);
}

export default mainModule;
