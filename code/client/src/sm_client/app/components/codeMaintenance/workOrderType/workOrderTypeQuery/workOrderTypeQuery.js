// LINT_TAG 208476A341E7E57B7FC62BCAB295E774CB90421A3BA11E9065DB2CCF15B6CED0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import workOrderTypeQueryComponent from './workOrderTypeQuery.component';
import workOrderTypeQueryService from './workOrderTypeQuery.svc';

let workOrderTypeQuery = angular.module('workOrderTypeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workordertype.workordertypequery', {
                url: '/workordertypequery',
                template: '<workordertypequery></workordertypequery>'
            });
    })
.directive('workordertypequery', workOrderTypeQueryComponent)
.factory('workOrderTypeQueryService', workOrderTypeQueryService.factory);

export default workOrderTypeQuery;