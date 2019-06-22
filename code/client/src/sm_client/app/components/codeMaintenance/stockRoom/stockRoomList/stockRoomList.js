// LINT_TAG 5AAC0A2325F74F53E4D370C9CD0DA18B5D43AABAAEA6022C76AE5FE0F64399E8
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
