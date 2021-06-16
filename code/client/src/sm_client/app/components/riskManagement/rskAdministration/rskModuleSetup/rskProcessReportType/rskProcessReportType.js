// LINT_TAG 62599A0A92C870AA961A2E12FAFDE80148E5276AD4FD1B5055A210B61E80771D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskProcessReportTypeComponent from './rskProcessReportType.component';
import rskProcessReportTypeService from './rskProcessReportType.svc';
// import rskProcessReportTypeDomain from './rskProcessReportType.domain';
import rskProcessReportTypeList from './rskProcessReportTypeList/rskProcessReportTypeList';
import rskProcessReportTypeGeneral from './rskProcessReportTypeGeneral/rskProcessReportTypeGeneral';
import rskProcessReportTypeIntroduction from './rskProcessReportTypeIntroduction/rskProcessReportTypeIntroduction';
import rskProcessReportTypeBodyAndClosing from './rskProcessReportTypeBodyAndClosing/rskProcessReportTypeBodyAndClosing';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let rskProcessReportType = angular.module('app.rskProcessReportType', [
    'ui.router',
    'ui.bootstrap',
    rskProcessReportTypeList.name,
    rskProcessReportTypeGeneral.name,
    rskProcessReportTypeIntroduction.name,
    rskProcessReportTypeBodyAndClosing.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rskprocessreporttype', {
                "abstract": true,
                "url":      '/rskprocessreporttype',
                "template": '<rskprocessreporttype></rskprocessreporttype>'
            });
    })
    .directive('rskprocessreporttype', rskProcessReportTypeComponent)
    .factory('rskProcessReportTypeService', rskProcessReportTypeService.factory);
    // .factory('rskProcessReportTypeDomain', rskProcessReportTypeDomain.factory)

export default rskProcessReportType;