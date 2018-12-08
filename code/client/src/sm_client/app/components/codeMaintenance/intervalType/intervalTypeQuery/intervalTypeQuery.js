// LINT_TAG 53698011A909DF8F4600A31D0B1AF95DAFD3306186F906B31DAF23A321F09100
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
