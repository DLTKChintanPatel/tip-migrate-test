// LINT_TAG 31187AC0AF4F20C6644404E0AD4C6BC25AB7377C77126E5418CF7D4B81F6C245
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import programCodeListComponent from './programCodeList.component';
import programCodeListService from './programCodeList.svc';

let programCodeList = angular.module('programCodeList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.programcode.programcodelist', {
                "url":      '/programcodelist',
                "template": '<programcodelist></programcodelist>'
            });
    })
    .directive('programcodelist', programCodeListComponent)
    .factory('programCodeListService', programCodeListService.factory);

export default programCodeList;