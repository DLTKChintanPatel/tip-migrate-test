// LINT_TAG B8D1D5923E773156E9912D1BE82B506C239CC70DD5836612D90B9F042FE1F983
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import snProcReportTypeGeneralComponent from './snProcReportTypeGeneral.component';
import snProcReportTypeGeneralService from './snProcReportTypeGeneral.svc';

let snProcReportTypeGeneral = angular.module('snProcReportTypeGeneral', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snprocreporttype.snprocreporttypegeneral', {
                url: '/snprocreporttypegeneral',
                template: '<snprocreporttypegeneral></snprocreporttypegeneral>',
            });
    })
.directive('snprocreporttypegeneral', snProcReportTypeGeneralComponent)
.factory('snProcReportTypeGeneralService', snProcReportTypeGeneralService.factory);

export default snProcReportTypeGeneral;