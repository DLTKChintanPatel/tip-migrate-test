// LINT_TAG 82A934FBFC62007EC77B8229C5342C504B84D26923EC2470B81457CD64C94A3E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import snProcReportTypeBodyComponent from './snProcReportTypeBody.component';
import snProcReportTypeBodyService from './snProcReportTypeBody.svc';

let snProcReportTypeBody = angular.module('snProcReportTypeBody', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snprocreporttype.snprocreporttypebody', {
                url: '/snprocreporttypebody',
                template: '<snprocreporttypebody></snprocreporttypebody>',
            });
    })
.directive('snprocreporttypebody', snProcReportTypeBodyComponent)
.factory('snProcReportTypeBodyService', snProcReportTypeBodyService.factory);

export default snProcReportTypeBody;