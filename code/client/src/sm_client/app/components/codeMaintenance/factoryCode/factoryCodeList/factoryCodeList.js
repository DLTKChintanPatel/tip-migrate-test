// LINT_TAG 1A88245927E08D425D4D96214A050AB2FFFB9D2F36A10D0773805E2BC733CCD0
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
