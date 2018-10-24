// LINT_TAG 2E95A223C1019630EE0D978EE1CFB9F2DCCCA50A3EA9F67AB12DAA06F4F35696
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
