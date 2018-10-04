// LINT_TAG D874F859C3775A317110F48D263409746567AB91D4495205DD0DA5FADEB08F71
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