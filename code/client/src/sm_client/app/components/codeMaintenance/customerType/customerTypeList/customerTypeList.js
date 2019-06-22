// LINT_TAG 8EF29A9653A4D10B653DCCEA56F581CFAA4D79D0D7F7836A9259CE7CAC525985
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