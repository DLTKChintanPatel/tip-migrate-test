// LINT_TAG B1F1EF92F9FA779B777682A4CAAFB3E6ABFED0F0563A09714105B6F9B34B8EAC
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
