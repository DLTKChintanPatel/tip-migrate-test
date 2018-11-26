// LINT_TAG 33BE0A56CD1F2432375E93F646252CC2573D5BE1B9299DEBD5E07A66E09433C5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import stockRoomComponent from './stockRoom.component';
import 'angular-sanitize';
import stockRoomService from './stockRoom.svc';
import stockRoomQuery from './stockRoomQuery/stockRoomQuery';
import stockRoomList from './stockRoomList/stockRoomList';
import stockRoomFormView from './stockRoomFormView/stockRoomFormView';
import stockRoomDomain from './stockRoom.domain';
import 'angular-ui-sortable';

let stockRoom = angular.module('stockroom', [
    'ui.router',
    'ui.bootstrap',
    stockRoomQuery.name,
    stockRoomList.name,
    stockRoomFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.stockroom', {
                abstract: false,
                url: '/stockroom',
                params: {
                    accessType: null,
                },
                template: '<stockroom></stockroom>'
            });
    })
.directive('stockroom', stockRoomComponent)
.factory('stockroomdomain', stockRoomDomain.factory)
.factory('stockroomservice', stockRoomService.factory);
export default stockRoom;