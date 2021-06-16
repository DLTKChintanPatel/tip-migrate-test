// LINT_TAG 4BBC9F7EB26181AA93CA671697477DC751D7BA7AA6FD8E19D18BAC8A3DA59E19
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