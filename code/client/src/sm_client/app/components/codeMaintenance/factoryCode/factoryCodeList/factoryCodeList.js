// LINT_TAG 66432C654DAF21FFEFC670A62E387DD68511FE56BF9EAFC8D1C12CB25506304C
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
