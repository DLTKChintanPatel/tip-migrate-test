// LINT_TAG 82724F8D26B8EF749CDC4DC49C7FEF1D993ED2207202344F0732A52A837AA173
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import snParamsTestInspectionComponent from './snParamsTestInspection.component';
import snParamsTestInspectionService from './snParamsTestInspection.svc';

let snParamsTestInspection = angular.module('snParamsTestInspection', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snparams.snparamstestinspection', {
                url: '/snparamstestinspection',
                template: '<snparamstestinspection></snparamstestinspection>',
            });
    })
.directive('snparamstestinspection', snParamsTestInspectionComponent)
.factory('snParamsTestInspectionService', snParamsTestInspectionService.factory);

export default snParamsTestInspection;