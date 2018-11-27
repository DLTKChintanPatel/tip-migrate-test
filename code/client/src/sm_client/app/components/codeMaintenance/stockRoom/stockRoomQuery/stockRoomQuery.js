// LINT_TAG 78950EFCE0BCDF88C7B347ACCEC1DAAB23A19C0D1B11FA7EA54DCA7CA3FA1949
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
