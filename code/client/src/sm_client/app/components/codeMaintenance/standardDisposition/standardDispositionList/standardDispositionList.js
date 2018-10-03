// LINT_TAG D8FBAC3690C9D246891DE60987743111DE32F9D47640EA843AC174828246E796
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