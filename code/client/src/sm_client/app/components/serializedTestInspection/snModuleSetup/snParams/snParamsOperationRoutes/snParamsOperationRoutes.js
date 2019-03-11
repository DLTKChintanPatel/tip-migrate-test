// LINT_TAG 7596EC7241CD3F79DE6669D6FA74E0EB4DEEFC5569FAEF9E9269FE9A01E275A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import snParamsOperationRoutesComponent from './snParamsOperationRoutes.component';
import snParamsOperationRoutesService from './snParamsOperationRoutes.svc';
import operationFindForm from '../../../../common/operationFindForm/operationFindForm';


let snParamsOperationRoutes = angular.module('snParamsOperationRoutes', [
	'ui.router','ngSanitize','app.common','operationfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snparams.snparamsoperationroutes', {
                url: '/snparamsoperationroutes',
                template: '<snparamsoperationroutes></snparamsoperationroutes>',
            });
    })
.directive('snparamsoperationroutes', snParamsOperationRoutesComponent)
.factory('snParamsOperationRoutesService', snParamsOperationRoutesService.factory);

export default snParamsOperationRoutes;