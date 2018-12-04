// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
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
