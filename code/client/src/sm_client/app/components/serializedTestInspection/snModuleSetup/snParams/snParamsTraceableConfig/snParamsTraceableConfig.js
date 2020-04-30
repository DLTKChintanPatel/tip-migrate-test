// LINT_TAG 75FA7BC1EF8FCC77E21AFDEA7B28E1E3219E59603D3F452440FB2314A7793373
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import snParamsTraceableConfigComponent from './snParamsTraceableConfig.component';
import snParamsTraceableConfigService from './snParamsTraceableConfig.svc';
import operationFindForm from '../../../../common/operationFindForm/operationFindForm';

let snParamsTraceableConfig = angular.module('snParamsTraceableConfig', [
    'ui.router', 'ngSanitize', 'app.common', 'operationfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snparams.snparamstraceableconfig', {
                "url":      '/snparamstraceableconfig',
                "template": '<snparamstraceableconfig></snparamstraceableconfig>',
            });
    })
    .directive('snparamstraceableconfig', snParamsTraceableConfigComponent)
    .factory('snParamsTraceableConfigService', snParamsTraceableConfigService.factory);

export default snParamsTraceableConfig;