// LINT_TAG 75FA7BC1EF8FCC77E21AFDEA7B28E1E3219E59603D3F452440FB2314A7793373
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import snParamsTraceableConfigReportComponent from './snParamsTraceableConfigReport.component';
import snParamsTraceableConfigReportService from './snParamsTraceableConfigReport.svc';
import operationFindForm from '../../../../../common/operationFindForm/operationFindForm';
import Grid from './../../../../../grid/grid';

let snParamsTraceableConfigReport = angular.module('snParamsTraceableConfigReport', [
    'ui.router', 'ngSanitize', 'app.common', 'operationfindform', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snparams.snparamstraceableconfig.report', {
                "url":      '/snparamstraceableconfigreport',
                "template": '<snparamstraceableconfigreport></snparamstraceableconfigreport>',
            });
    })
    .directive('snparamstraceableconfigreport', snParamsTraceableConfigReportComponent)
    .factory('snParamsTraceableConfigReportService', snParamsTraceableConfigReportService.factory);

export default snParamsTraceableConfigReport;