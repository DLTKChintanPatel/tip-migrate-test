// LINT_TAG 927797CF149EF6F5B538086C9824D7DDAE86445666B7A2780FEEF32B779AFD7B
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