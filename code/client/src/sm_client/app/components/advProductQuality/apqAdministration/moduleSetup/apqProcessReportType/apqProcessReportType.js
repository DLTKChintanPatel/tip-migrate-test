// LINT_TAG 10E992D30C21768F8639E3FE86996D8FE3BC86AE8012C8915F2AA8B564FC7280
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import apqProcessReportTypeComponent from './apqProcessReportType.component';
import apqProcessReportTypeService from './apqProcessReportType.svc';
import apqProcessReportTypeDomain from './apqProcessReportType.domain';
import apqProcessReportTypeList from './apqProcessReportTypeList/apqProcessReportTypeList'
import apqProcessReportTypeGeneral from './apqProcessReportTypeGeneral/apqProcessReportTypeGeneral';
import apqProcessReportTypeIntroduction from './apqProcessReportTypeIntroduction/apqProcessReportTypeIntroduction';
import apqProcessReportTypeBodyAndClosing from './apqProcessReportTypeBodyAndClosing/apqProcessReportTypeBodyAndClosing';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let apqProcessReportType = angular.module('app.apqProcessReportType', [
        'ui.router',
        'ui.bootstrap',
        apqProcessReportTypeList.name,
        apqProcessReportTypeGeneral.name,
        apqProcessReportTypeIntroduction.name,
        apqProcessReportTypeBodyAndClosing.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.apqprocessreporttype', {
                abstract: true,
                url: '/apqprocessreporttype',
                template: '<apqprocessreporttype></apqprocessreporttype>'
            });
    })
    .directive('apqprocessreporttype', apqProcessReportTypeComponent)
    .factory('apqProcessReportTypeDomain', apqProcessReportTypeDomain.factory)
    .factory('apqProcessReportTypeService', apqProcessReportTypeService.factory)
    
export default apqProcessReportType;