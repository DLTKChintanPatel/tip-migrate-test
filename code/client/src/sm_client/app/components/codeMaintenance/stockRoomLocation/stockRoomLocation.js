// LINT_TAG 327E3FD88DA21494AA2673283F274A956A87BEE281FDD980D05F12912F781F7E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import stockRoomLocationComponent from './stockRoomLocation.component';
import 'angular-sanitize';
import stockRoomLocationService from './stockRoomLocation.svc';
import stockRoomLocationQuery from './stockRoomLocationQuery/stockRoomLocationQuery';
import stockRoomLocationList from './stockRoomLocationList/stockRoomLocationList';
import stockRoomLocationFormView from './stockRoomLocationFormView/stockRoomLocationFormView';
import stockRoomLocationDomain from './stockRoomLocation.domain';
import 'angular-ui-sortable';

let stockRoomLocation = angular.module('stockroomlocation', [
    'ui.router',
    'ui.bootstrap',
    stockRoomLocationQuery.name,
    stockRoomLocationList.name,
    stockRoomLocationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.stockroomlocation', {
                abstract: false,
                url: '/stockroomlocation',
                params: {
                    accessType: null,
                },
                template: '<stockroomlocation></stockroomlocation>'
            });
    })
.directive('stockroomlocation', stockRoomLocationComponent)
.factory('stockroomlocationdomain', stockRoomLocationDomain.factory)
.factory('stockroomlocationservice', stockRoomLocationService.factory);
export default stockRoomLocation;