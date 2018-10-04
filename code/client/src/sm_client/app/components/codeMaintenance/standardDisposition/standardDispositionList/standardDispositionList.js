// LINT_TAG 6B79D3315131FF2663BF1814208679F57F5A346E4181CB2B802BFF53D775F50
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import standardDispositionListComponent from './standardDispositionList.component';
import standardDispositionListService from './standardDispositionList.svc';

let standardDispositionList = angular.module('standarddispositionList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standarddisposition.standarddispositionlist', {
                url: '/standarddispositionlist',
                template: '<standarddispositionlist></standarddispositionlist>'
            });
    })
.directive('standarddispositionlist', standardDispositionListComponent)
.factory('standardDispositionListService', standardDispositionListService.factory);

export default standardDispositionList;