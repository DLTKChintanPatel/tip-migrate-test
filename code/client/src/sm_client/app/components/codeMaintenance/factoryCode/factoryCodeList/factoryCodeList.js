// LINT_TAG 76C5EDEC3223F4B70F82CDC31AC00F98D4F41F545FFDDF808F0708FFDE582C99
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
