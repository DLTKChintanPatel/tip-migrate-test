// LINT_TAG B2BC749225AC363C9BBC2217D069BF3838157819F854CEB45D16938A9E72C6F6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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