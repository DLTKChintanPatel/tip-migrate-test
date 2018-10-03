// LINT_TAG C239985539E4869E75DAD79EFCD6F61D64120FEB7CB2C5EA74B219BA48FCF6A2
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