// LINT_TAG BFB984D38A086E3207BE83C52EBD495E9BBBD671588B9F978EC695E759D172F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import workOrderTypeListComponent from './workOrderTypeList.component';
import workOrderTypeListService from './workOrderTypeList.svc';

let workOrderTypeList = angular.module('workOrderTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workordertype.workordertypelist', {
                url: '/workordertypelist',
                template: '<workordertypelist></workordertypelist>'
            });
    })
.directive('workordertypelist', workOrderTypeListComponent)
.factory('workOrderTypeListService', workOrderTypeListService.factory);

export default workOrderTypeList;