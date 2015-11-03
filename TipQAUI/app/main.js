import angular  from 'angular'
import 'angular-ui'
import ngNewRouter  from 'angular/router'
import * as SupRateHistoryModule  from './components/supRateHistory/supRateHistory.module'
import * as HomeModule  from './components/home/home.module'

console.log(angular.version);

let mainModule = angular.module('tiptechqa', ['ngNewRouter','ui.bootstrap'])
  .config(['$componentLoaderProvider', SetTemplatesPath])
  .controller('AppController', ['$router', AppController])
  .service('HomeService',HomeModule.svc)
  .controller('HomeController',HomeModule.ctrl)
  .service('SupRateHistoryService',SupRateHistoryModule.svc)
  .controller('SupRateHistoryController',SupRateHistoryModule.ctrl);

function SetTemplatesPath ($componentLoaderProvider){
  $componentLoaderProvider.setTemplateMapping(name => `app/components/${name}/${name}.html`);
}

function AppController ($router) {
  $router.config([
    { path: '/', redirectTo: '/home' },
    { path: '/home', component: 'home', as: 'detail' },
    { path: '/supRateHistory', component: 'supRateHistory' }
  ]);
}

export default mainModule;
