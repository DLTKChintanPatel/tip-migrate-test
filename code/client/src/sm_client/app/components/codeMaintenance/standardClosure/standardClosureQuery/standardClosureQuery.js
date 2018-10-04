// LINT_TAG AA276A76FFCBFCCF1877F3984574404B57DF02401B77014A053FBADE17AA0095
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