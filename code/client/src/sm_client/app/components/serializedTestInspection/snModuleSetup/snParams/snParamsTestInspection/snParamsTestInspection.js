// LINT_TAG 64F0C5EF902DB32A92BE1B5BA71E1CE0D0630E97D85734F906D4C2080376FFD2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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