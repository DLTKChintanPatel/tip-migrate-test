// LINT_TAG AFA0DAFE3A080E773CD05192DD2A06117FB110CA0B99D477F6F2298AD2662387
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
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let caProcessReportType = angular.module('app.caProcessReportType', [
        'ui.router',
        'ui.bootstrap',
        caProcessReportTypeList.name,
        caProcessReportTypeGeneral.name,
        caProcessReportTypeIntroduction.name,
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