// LINT_TAG C334634554BBB237B55D5B538039B7E68D6E2FA0F24673CA0B54E44813D212C2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import snParamsTraceableConfigComponent from './snParamsTraceableConfig.component';
import snParamsTraceableConfigDetail from './snParamsTraceableConfigDetails/snParamsTraceableConfigDetails';
import snParamsTraceableConfigReport from './snParamsTraceableConfigReport/snParamsTraceableConfigReport';

let snParamsTraceableConfig = angular.module('snParamsTraceableConfig', [
    'ui.router', 'ngSanitize', 'app.common', snParamsTraceableConfigDetail.name, snParamsTraceableConfigReport.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snparams.snparamstraceableconfig', {
                "url":      '/snparamstraceableconfig',
                "template": '<snparamstraceableconfig></snparamstraceableconfig>',
            });
    })
    .directive('snparamstraceableconfig', snParamsTraceableConfigComponent);

export default snParamsTraceableConfig;