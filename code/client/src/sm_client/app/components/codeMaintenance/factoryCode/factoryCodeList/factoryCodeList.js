// LINT_TAG 971EFFE6546CD218A4D4EAA4E173C68B0EE5478CFA103748321140563A8794E9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryCodeListComponent from './factoryCodeList.component';
import factoryCodeListService from './factoryCodeList.svc';

let factoryCodeList = angular.module('factoryCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.factorycode.factorycodelist', {
                url: '/factorycodelist',
                template: '<factorycodelist></factorycodelist>'
            });
    })
.directive('factorycodelist', factoryCodeListComponent)
.factory('factoryCodeListService', factoryCodeListService.factory);

export default factoryCodeList;
