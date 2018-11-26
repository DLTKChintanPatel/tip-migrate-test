// LINT_TAG CE3A3A5FC157199376969C8B456F9BB3CF50427E6943F55EC0459A5D613E37D7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import stockRoomQueryComponent from './stockRoomQuery.component';
import stockRoomQueryService from './stockRoomQuery.svc';

let stockRoomQuery = angular.module('stockRoomQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.stockroom.stockroomquery', {
                url: '/stockroomquery',
                template: '<stockroomquery></stockroomquery>'
            });
    })
.directive('stockroomquery', stockRoomQueryComponent)
.factory('stockroomqueryService', stockRoomQueryService.factory);

export default stockRoomQuery;
