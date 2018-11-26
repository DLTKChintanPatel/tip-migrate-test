// LINT_TAG 1F15A77BD4F794D648360B5E00A3A1EB1F20D44FFC43F33A7FC042AB4DEA4A8F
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