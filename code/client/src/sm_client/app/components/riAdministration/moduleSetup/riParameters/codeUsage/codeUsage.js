// LINT_TAG 8E82454DB95B77F2D391219E3945EEFC381226AC4DB05583B55EAFBF7A97FE83
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import codeUsageComponent from './codeUsage.component';
import codeUsageService from './codeUsage.svc';

let RiParamsCodeUsage = angular.module('riParametersCodeUsage', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.codeusage', {
                url: '/codeusage',
                template: '<riparameterscodeusage></riparameterscodeusage>'
            });
    })
.directive('riparameterscodeusage', codeUsageComponent)
.factory('codeUsageService', codeUsageService.factory);

export default RiParamsCodeUsage;