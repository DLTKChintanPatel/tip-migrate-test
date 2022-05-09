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