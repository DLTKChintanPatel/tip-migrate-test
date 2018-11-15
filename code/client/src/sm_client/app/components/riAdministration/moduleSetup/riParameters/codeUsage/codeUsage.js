// LINT_TAG 10FFFE0AD46A1E246698F5769849B467DED2BBDD8D039CD8C132964A24DAD9AA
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