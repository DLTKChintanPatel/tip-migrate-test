// LINT_TAG FB3E24392B790B0B6FE15081060EA8C07642360A13E1F54DDD3CB7054BC085A2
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
                template: '<standardclosurequery></standardclosurequery>',
                params: {
                    accessType: null,
                },
            });
    })
.directive('standardclosurequery', standardClosureQueryComponent)
.factory('standardClosureQueryService', standardClosureQueryService.factory);

export default standardClosureQuery;