// LINT_TAG 8DD97E5AEC5AFEEE6AFF9BBDD8342E801E858E6BA5622AC273168C5834B3E4FD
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