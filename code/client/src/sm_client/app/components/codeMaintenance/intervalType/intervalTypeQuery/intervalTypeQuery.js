// LINT_TAG B0E561E17D83DF03DCEE46EBCA23B589B0D5626313C9EBB1249F3656541EAFE2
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
