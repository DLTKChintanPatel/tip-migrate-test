// LINT_TAG A2982B2C00A39474E7F9624570873647078923F88EA6C514F5138050F98C1DFD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import procedureCodeQueryComponent from './procedureCodeQuery.component';
import procedureCodeQueryService from './procedureCodeQuery.svc';

let procedureCodeQuery = angular.module('procedureCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.procedurecode.procedurecodequery', {
                url: '/procedurecodequery',
                template: '<procedurecodequery></procedurecodequery>'
            });
    })
.directive('procedurecodequery', procedureCodeQueryComponent)
.factory('procedurecodequeryService', procedureCodeQueryService.factory);

export default procedureCodeQuery;
