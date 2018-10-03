// LINT_TAG F41D6E320F5E016C3D46F14F3B9F77409692694980BED87B64F8D8F23CBCFEEE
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