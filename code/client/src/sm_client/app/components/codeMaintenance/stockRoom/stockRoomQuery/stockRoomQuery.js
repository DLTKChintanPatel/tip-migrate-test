// LINT_TAG 53698011A909DF8F4600A31D0B1AF95DAFD3306186F906B31DAF23A321F09100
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
