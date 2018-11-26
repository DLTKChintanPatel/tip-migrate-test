// LINT_TAG 62C8BF0153003DF47205B15283A721C8250E9527093F97D766D618BAD9076145
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import stockRoomListComponent from './stockRoomList.component';
import stockRoomListService from './stockRoomList.svc';

let stockRoomList = angular.module('stockRoomList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.stockroom.stockroomlist', {
                url: '/stockroomlist',
                template: '<stockroomlist></stockroomlist>'
            });
    })
.directive('stockroomlist', stockRoomListComponent)
.factory('stockRoomListService', stockRoomListService.factory);

export default stockRoomList;
