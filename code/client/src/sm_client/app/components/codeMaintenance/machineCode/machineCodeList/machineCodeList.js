// LINT_TAG 270F6E09A0FC6666A88C3311EBC241E1FEA4045189498E09B6FE2A9360A9FBED
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import machineCodeListComponent from './machineCodeList.component';
import machineCodeListService from './machineCodeList.svc';

let machineCodeList = angular.module('machineCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.machinecode.machinecodelist', {
                url: '/machinecodelist',
                template: '<machinecodelist></machinecodelist>'
            });
    })
.directive('machinecodelist', machineCodeListComponent)
.factory('machineCodeListService', machineCodeListService.factory);

export default machineCodeList;