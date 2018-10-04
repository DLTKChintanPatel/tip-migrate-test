// LINT_TAG BA7A30528F5FAB19A73464E7913A52AE74C1CFF0B09137D0F99EF5B24F9145D5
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