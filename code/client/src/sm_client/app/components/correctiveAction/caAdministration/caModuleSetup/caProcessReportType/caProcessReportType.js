// LINT_TAG 896A49A4231381D865F5ADB73B4081ACE36A626B3448856CA352D5A942546F84
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caProcessReportTypeComponent from './caProcessReportType.component';
import caProcessReportTypeService from './caProcessReportType.svc';
import caProcessReportTypeDomain from './caProcessReportType.domain';
import caProcessReportTypeList from './caProcessReportTypeList/caProcessReportTypeList'
import caProcessReportTypeGeneral from './caProcessReportTypeGeneral/caProcessReportTypeGeneral';
import caProcessReportTypeIntroduction from './caProcessReportTypeIntroduction/caProcessReportTypeIntroduction';
import caProcessReportTypeBodyAndClosing from './caProcessReportTypeBodyAndClosing/caProcessReportTypeBodyAndClosing';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let caProcessReportType = angular.module('app.caProcessReportType', [
        'ui.router',
        'ui.bootstrap',
        caProcessReportTypeList.name,
        caProcessReportTypeGeneral.name,
        caProcessReportTypeIntroduction.name,
        caProcessReportTypeBodyAndClosing.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.caprocessreporttype', {
                abstract: true,
                url: '/caprocessreporttype',
                template: '<caprocessreporttype></caprocessreporttype>'
            });
    })
    .directive('caprocessreporttype', caProcessReportTypeComponent)
    .factory('caProcessReportTypeDomain', caProcessReportTypeDomain.factory)
    .factory('caProcessReportTypeService', caProcessReportTypeService.factory)
    
export default caProcessReportType;