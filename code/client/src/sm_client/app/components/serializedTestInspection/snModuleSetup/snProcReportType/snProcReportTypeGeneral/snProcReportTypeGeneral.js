// LINT_TAG 8AAEFF050F2F261ED65D6E5ABE778B4132311F745F218BD36E8B7D1211B6019E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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