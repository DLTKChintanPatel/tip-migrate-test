// LINT_TAG 98B1E83E111FDECE7402535488BBC5B0E26C80EA1545C76B8B95C5AEEFE20113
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