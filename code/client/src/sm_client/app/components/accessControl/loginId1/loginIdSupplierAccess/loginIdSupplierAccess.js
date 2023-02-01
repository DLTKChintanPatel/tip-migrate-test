'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import loginIdSupplierAccessComponent from './loginIdSupplierAccess.component';
import loginIdSupplierAccessService from './loginIdSupplierAccess.svc';

let loginIdSupplierAccess = angular.module('loginIdSupplierAccess', [
	'ui.router','dx','ngSanitize'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid.loginidsupplieraccess', {
                url: '/loginidsupplieraccess',
                template: '<loginidsupplieraccess></loginidsupplieraccess>'
            });
    })
.directive('loginidsupplieraccess', loginIdSupplierAccessComponent)
.factory('loginIdSupplierAccessService', loginIdSupplierAccessService.factory);

export default loginIdSupplierAccess;
