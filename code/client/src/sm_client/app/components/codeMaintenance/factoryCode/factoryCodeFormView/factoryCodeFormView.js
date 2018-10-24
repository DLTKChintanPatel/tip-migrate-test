// LINT_TAG E11586286D768EF657DC62AF3A6BE34C7E79389E14E28476043CF226BD016CC4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryCodeFormViewComponent from './factoryCodeFormView.component';
import factoryCodeFormViewService from './factoryCodeFormView.svc';

let factoryCodeFormView = angular.module('factoryCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.factorycode.factorycodeformview', {
                url: '/factorycodeformview',
                template: '<factorycodeformview></factorycodeformview>'
            });
    })
.directive('factorycodeformview', factoryCodeFormViewComponent)
.factory('factoryCodeFormViewService', factoryCodeFormViewService.factory);

export default factoryCodeFormView;
