// LINT_TAG CB64F9CCA519D158B8E334B508B253418784802C465511D31DEBAC230C6C86DB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';;
import snParamsTraceableConfigComponent from './snParamsTraceableConfig.component';
import snParamsTraceableConfigService from './snParamsTraceableConfig.svc';
import operationFindForm from '../../../../common/operationFindForm/operationFindForm';


let snParamsTraceableConfig = angular.module('snParamsTraceableConfig', [
	'ui.router','ngSanitize','app.common','operationfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snparams.snparamstraceableconfig', {
                url: '/snparamstraceableconfig',
                template: '<snparamstraceableconfig></snparamstraceableconfig>',
            });
    })
.directive('snparamstraceableconfig', snParamsTraceableConfigComponent)
.factory('snParamsTraceableConfigService', snParamsTraceableConfigService.factory);

export default snParamsTraceableConfig;