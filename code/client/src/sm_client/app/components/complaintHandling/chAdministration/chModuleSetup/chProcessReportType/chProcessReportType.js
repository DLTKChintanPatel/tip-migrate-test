// LINT_TAG CB7106CDAE26AF3F9CD3004191F88FD1A451C0CA879ACDC3A4731782041741A1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chProcessReportTypeComponent from './chProcessReportType.component';
import chProcessReportTypeService from './chProcessReportType.svc';
import chProcessReportTypeDomain from './chProcessReportType.domain';
import chProcessReportTypeList from './chProcessReportTypeList/chProcessReportTypeList';
import chProcessReportTypeGeneral from './chProcessReportTypeGeneral/chProcessReportTypeGeneral';
import chProcessReportTypeIntroduction from './chProcessReportTypeIntroduction/chProcessReportTypeIntroduction';
import chProcessReportTypeBodyAndClosing from './chProcessReportTypeBodyAndClosing/chProcessReportTypeBodyAndClosing';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let chProcessReportType = angular.module('app.chProcessReportType', [
        'ui.router',
        'ui.bootstrap',
        chProcessReportTypeList.name,
        chProcessReportTypeGeneral.name,
        chProcessReportTypeIntroduction.name,
        chProcessReportTypeBodyAndClosing.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chprocessreporttype', {
                abstract: true,
                url: '/chprocessreporttype',
                template: '<chprocessreporttype></chprocessreporttype>'
            });
    })
    .directive('chprocessreporttype', chProcessReportTypeComponent)
    .factory('chProcessReportTypeDomain', chProcessReportTypeDomain.factory)
    .factory('chProcessReportTypeService', chProcessReportTypeService.factory)
    
export default chProcessReportType;