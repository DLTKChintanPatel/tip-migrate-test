// LINT_TAG DD1E59788420542A6867E7FF7DAFC4E8B165C0C2A5381EC4D1341F6B3A836A98
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskTypeRelProcessReportComponent from './rskTypeRelProcessReport.component';
import rskTypeRelProcessReportService from './rskTypeRelProcessReport.svc';
import processCodeFindFormModule from '../../../../../../common/processCodeFindForm/processCodeFindForm';

let rskTypeRelProcessReport = angular.module('rskTypeRelProcessReport', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        processCodeFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelprocessreport', {
                url: '/rsktyperelprocessreport',
                template: '<rsktyperelprocessreport></rsktyperelprocessreport>'
            });
    })
    .directive('rsktyperelprocessreport', rskTypeRelProcessReportComponent)
    .factory('rskTypeRelProcessReportService', rskTypeRelProcessReportService.factory);

export default rskTypeRelProcessReport;
