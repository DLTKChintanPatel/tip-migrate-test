// LINT_TAG 5027E7FA9083FBC35C1F2249B6A4DC3D48357ECD833CA0C8EA81ACE471BCF949
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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