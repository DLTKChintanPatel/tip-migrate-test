// LINT_TAG DB6E81AFDABA769FD546DDE8A8804808DA73BB7D3E4A02327BFD507D78246D0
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