// LINT_TAG 28C75308636441B17845AEAB9B1698FD5CC6315EBF7DF21078930F951826E4D5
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
