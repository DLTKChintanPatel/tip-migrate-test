// LINT_TAG 9593E163D1E231B1E4783E4CBCF97E59CF9966FBE09429A56CE592B39BEFE8CC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import stockRoomLocationListComponent from './stockRoomLocationList.component';
import stockRoomLocationListService from './stockRoomLocationList.svc';

let stockRoomLocationList = angular.module('stockRoomLocationList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.stockroomlocation.stockroomlocationlist', {
                url: '/stockroomlocationlist',
                template: '<stockroomlocationlist></stockroomlocationlist>'
            });
    })
.directive('stockroomlocationlist', stockRoomLocationListComponent)
.factory('stockRoomLocationListService', stockRoomLocationListService.factory);

export default stockRoomLocationList;
