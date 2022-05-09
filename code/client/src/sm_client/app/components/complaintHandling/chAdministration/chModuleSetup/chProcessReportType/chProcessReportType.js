// LINT_TAG 866B2E51575DAA5AE27A9B0F5914E4D7E8C304D565F3D5FB66833DF4BA1559DE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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