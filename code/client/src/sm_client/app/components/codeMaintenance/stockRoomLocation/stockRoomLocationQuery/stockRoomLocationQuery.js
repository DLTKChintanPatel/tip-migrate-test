// LINT_TAG C378AA8C7F15413931F8DA1434CDC4625CF06F565591ACC1D7BEC1496AFA9982
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import stockRoomLocationQueryComponent from './stockRoomLocationQuery.component';
import stockRoomLocationQueryService from './stockRoomLocationQuery.svc';
import loginIdFindFormModule from '../../../common/loginIdFindForm/loginIdFindForm';


let stockRoomLocationQuery = angular.module('stockRoomLocationQuery', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    loginIdFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.stockroomlocation.stockroomlocationquery', {
                url: '/stockroomlocationquery',
                template: '<stockroomlocationquery></stockroomlocationquery>'
            });
    })
.directive('stockroomlocationquery', stockRoomLocationQueryComponent)
.factory('stockroomlocationqueryService', stockRoomLocationQueryService.factory);

export default stockRoomLocationQuery;
