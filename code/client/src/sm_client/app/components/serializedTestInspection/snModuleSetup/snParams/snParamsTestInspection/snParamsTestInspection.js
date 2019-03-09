// LINT_TAG CB64F9CCA519D158B8E334B508B253418784802C465511D31DEBAC230C6C86DB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';;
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