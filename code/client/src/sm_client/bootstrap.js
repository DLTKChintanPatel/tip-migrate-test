'use strict';
import angular from 'angular';
import appModule from './app/app';
import './app/common/html/template';

/*
 * As we are using ES6 with Angular 1.x we can't use ng-app directive
 * to bootstrap the application as modules are loaded asynchronously.
 * Instead, we need to bootstrap the application manually
 */
var container = document.getElementById('app-container');
var noAngularDOM;

angular.element(document).ready(() => {
    angular.bootstrap(container, [appModule.name]), {
        strictDi: true
    };
});

export function __unload(){
    container = document.getElementById('app-container');
    container.remove();
    document.body.appendChild(noAngularDOM.cloneNode(true));
}
