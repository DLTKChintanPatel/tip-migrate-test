// LINT_TAG D55C96883B06A36E0882A35F71F519C93B2EBEBA76034F16F1FC48A94DD98C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import intervalTypeQueryComponent from './intervalTypeQuery.component';
import intervalTypeQueryService from './intervalTypeQuery.svc';

let intervalTypeQuery = angular.module('intervalTypeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.intervaltype.intervaltypequery', {
                url: '/intervaltypequery',
                template: '<intervaltypequery></intervaltypequery>'
            });
    })
.directive('intervaltypequery', intervalTypeQueryComponent)
.factory('intervaltypequeryService', intervalTypeQueryService.factory);

export default intervalTypeQuery;
