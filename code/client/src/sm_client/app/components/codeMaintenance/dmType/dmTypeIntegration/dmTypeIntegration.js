// LINT_TAG BB50A171EF0B9F3BE9B8DE7952E75F1926EA8DA447C4813288E367CE44B3533B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dmTypeIntegrationComponent from './dmTypeIntegration.component';
import dmTypeIntegrationModuleService from './dmTypeIntegrationModule.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let dmTypeIntegrationModule = angular.module('dmtypeintegration', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmtype.dmtypeintegration', {
                "url": '/dmtypeintegration',
                "template": '<dmtypeintegration></dmtypeintegration>'
            });
    })
.directive('dmtypeintegration', 
dmTypeIntegrationComponent)

.factory( 'dmTypeIntegrationModuleService', dmTypeIntegrationModuleService.factory );
export default dmTypeIntegrationModule;
