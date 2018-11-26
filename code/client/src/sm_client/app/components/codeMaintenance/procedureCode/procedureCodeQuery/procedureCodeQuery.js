// LINT_TAG 7F3120F77817173969406E0B9C11393BC1AA4A92AFB490D462B4C8F9A49A59D8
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
