// LINT_TAG ECEC8DFFE802FBD711D463781EDC9FD67FA6DE2803AF93F61463179E781A5A38
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import snProcReportTypeListComponent from './snProcReportTypeList.component';
import snProcReportTypeListService from './snProcReportTypeList.svc';

let snProcReportTypeList = angular.module('snProcReportTypeList', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snprocreporttype.snprocreporttypelist', {
                url: '/snprocreporttypelist',
                template: '<snprocreporttypelist></snprocreporttypelist>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('snprocreporttypelist', snProcReportTypeListComponent)
.factory('snProcReportTypeListService', snProcReportTypeListService.factory);

export default snProcReportTypeList;