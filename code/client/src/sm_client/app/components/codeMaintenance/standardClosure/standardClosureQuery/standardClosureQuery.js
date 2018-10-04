// LINT_TAG C087AA99CDE4CE89ED8F6E0B7085080220E9CFD38D72744A52F7133E511E4271
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import standardClosureQueryComponent from './standardClosureQuery.component';
import standardClosureQueryService from './standardClosureQuery.svc';

let standardClosureQuery = angular.module('standardClosureQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standardclosure.standardclosurequery', {
                url: '/standardclosurequery',
                template: '<standardclosurequery></standardclosurequery>'
            });
    })
.directive('standardclosurequery', standardClosureQueryComponent)
.factory('standardClosureQueryService', standardClosureQueryService.factory);

export default standardClosureQuery;