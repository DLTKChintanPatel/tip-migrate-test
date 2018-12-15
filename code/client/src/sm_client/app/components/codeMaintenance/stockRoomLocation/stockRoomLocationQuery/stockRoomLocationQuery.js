// LINT_TAG D9A8F3115F90BBF3AE6259885E4796CD56A6F9D3714B78587A16B1A245557B41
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
