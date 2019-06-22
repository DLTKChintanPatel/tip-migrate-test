// LINT_TAG 70B326E37FCF1B5502B9B0290C4790428F38A5ED0ECD32245FBDDE5941BC4598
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