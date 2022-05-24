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
import cmProcessReportTypeComponent from './cmProcessReportType.component';
import cmProcessReportTypeService from './cmProcessReportType.svc';
import cmProcessReportTypeDomain from './cmProcessReportType.domain';
import cmProcessReportTypeList from './cmProcessReportTypeList/cmProcessReportTypeList'
import cmProcessReportTypeGeneral from './cmProcessReportTypeGeneral/cmProcessReportTypeGeneral';
import cmProcessReportTypeIntroduction from './cmProcessReportTypeIntroduction/cmProcessReportTypeIntroduction';
import cmProcessReportTypeBodyAndClosing from './cmProcessReportTypeBodyAndClosing/cmProcessReportTypeBodyAndClosing';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let cmProcessReportType = angular.module('app.cmProcessReportType', [
        'ui.router',
        'ui.bootstrap',
        cmProcessReportTypeList.name,
        cmProcessReportTypeGeneral.name,
        cmProcessReportTypeIntroduction.name,
        cmProcessReportTypeBodyAndClosing.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cmprocessreporttype', {
                abstract: true,
                url: '/cmprocessreporttype',
                template: '<cmprocessreporttype></cmprocessreporttype>'
            });
    })
    .directive('cmprocessreporttype', cmProcessReportTypeComponent)
    .factory('cmProcessReportTypeDomain', cmProcessReportTypeDomain.factory)
    .factory('cmProcessReportTypeService', cmProcessReportTypeService.factory)
    
export default cmProcessReportType;