import angular  from 'angular'
import 'angular-ui'
import ngNewRouter  from 'angular/router'
import { $ as jQuery } from 'jquery';
import {$ as knockout} from 'knockout';
import {$ as Globalize} from "globalize";
import { $ as devexpress} from 'devexpress';
import * as GridModule  from './components/grid/grid.module'
import * as HomeModule  from './components/home/home.module'

console.log(angular.version);

let mainModule = angular.module('tiptechqa', ['ngNewRouter','ui.bootstrap'])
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

export default mainModule;
