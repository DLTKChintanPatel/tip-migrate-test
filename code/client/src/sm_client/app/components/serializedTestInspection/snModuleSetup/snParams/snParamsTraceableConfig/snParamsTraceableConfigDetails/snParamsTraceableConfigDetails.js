// LINT_TAG 75FA7BC1EF8FCC77E21AFDEA7B28E1E3219E59603D3F452440FB2314A7793373
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import snParamsTraceableConfigDetailsComponent from './snParamsTraceableConfigDetails.component';
import snParamsTraceableConfigDetailsService from './snParamsTraceableConfigDetails.svc';
import operationFindForm from '../../../../../common/operationFindForm/operationFindForm';

let snParamsTraceableConfigDetails = angular.module('snParamsTraceableConfigDetails', [
    'ui.router', 'ngSanitize', 'app.common', 'operationfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snparams.snparamstraceableconfig.details', {
                "url":      '/snparamstraceableconfigdetails',
                "template": '<snparamstraceableconfigdetails></snparamstraceableconfigdetails>',
            });
    })
    .directive('snparamstraceableconfigdetails', snParamsTraceableConfigDetailsComponent)
    .factory('snParamsTraceableConfigDetailsService', snParamsTraceableConfigDetailsService.factory);

export default snParamsTraceableConfigDetails;