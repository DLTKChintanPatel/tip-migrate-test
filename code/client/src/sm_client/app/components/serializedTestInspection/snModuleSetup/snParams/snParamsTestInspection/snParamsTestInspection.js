// LINT_TAG 4CD910B0030E5C8AB9D45D997B48DEE9D994A4BE28C72A526498C5D1965E18A1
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