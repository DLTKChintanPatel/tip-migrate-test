// LINT_TAG 176F0AB74AB1D5F13D36A4C50C2576C6099DFF16E45A701AAE5F5D488BF78D79
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import customerTypeListComponent from './customerTypeList.component';
import customerTypeListService from './customerTypeList.svc';

let customerTypeList = angular.module('customerTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customertype.customertypelist', {
                url: '/customertypelist',
                template: '<customertypelist></customertypelist>'
            });
    })
.directive('customertypelist', customerTypeListComponent)
.factory('customerTypeListService', customerTypeListService.factory);

export default customerTypeList;