// LINT_TAG BB50A171EF0B9F3BE9B8DE7952E75F1926EA8DA447C4813288E367CE44B3533B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dmTypeCodeUsageComponent from './dmTypeCodeUsage.component';
import dmTypeCodeUsageService from './dmTypeCodeUsage.svc';
import 'angular-sanitize';

let dmTypeCodeUsage = angular.module('dmtypecodeusage', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmtype.dmtypecodeusage', {
                "url": '/dmtypecodeusage',
                "template": '<dmtypecodeusage></dmtypecodeusage>'
            });
    })
.directive('dmtypecodeusage',dmTypeCodeUsageComponent)
.factory( 'dmTypeCodeUsageService', dmTypeCodeUsageService.factory );
export default dmTypeCodeUsage;
