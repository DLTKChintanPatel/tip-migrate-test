// LINT_TAG CBAC1F5CBAD3749436CAF23E594F4FEF028B253F92556CD9665071D2FFC54713
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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