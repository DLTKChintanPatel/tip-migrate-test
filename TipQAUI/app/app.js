import angular  from 'angular'
import $  from 'angular-ui'
import ngNewRouter  from 'angular/router'
import * as GridModule  from './components/grid/grid.module'
import * as HomeModule  from './components/home/home.module'
//import * as jquery  from 'jquery'
//import * as devexpress  from 'devexpress/bower-devextreme'

console.log(angular.version);

angular.module('tiptechqa_ui', ['ngNewRouter','ui.bootstrap'])
  .config(['$componentLoaderProvider', SetTemplatesPath])
  .controller('AppController', ['$router', AppController])
  .service('HomeService',HomeModule.svc)
  .controller('HomeController',HomeModule.ctrl)
  .service('GridService',GridModule.svc)
  .controller('GridController',GridModule.ctrl);

function SetTemplatesPath ($componentLoaderProvider){
  $componentLoaderProvider.setTemplateMapping(name => `app/components/${name}/${name}.html`);
}

function AppController ($router) {
  $router.config([
    { path: '/', redirectTo: '/home' },
    { path: '/home', component: 'home' },
    { path: '/grid', component: 'grid' }
  ]);
}
