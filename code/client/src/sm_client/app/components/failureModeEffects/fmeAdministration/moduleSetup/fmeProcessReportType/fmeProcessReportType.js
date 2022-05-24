// LINT_TAG A753F09BC4E9CF9290313EBF80E7693A9923692185B3168E300284166A6AFD4A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeProcessReportTypeComponent from './fmeProcessReportType.component';
import fmeProcessReportTypeService from './fmeProcessReportType.svc';
import fmeProcessReportTypeDomain from './fmeProcessReportType.domain';
import fmeProcessReportTypeList from './fmeProcessReportTypeList/fmeProcessReportTypeList';
import fmeProcessReportTypeGeneral from './fmeProcessReportTypeGeneral/fmeProcessReportTypeGeneral';
import fmeProcessReportTypeIntroduction from './fmeProcessReportTypeIntroduction/fmeProcessReportTypeIntroduction';
import fmeProcessReportTypeBodyAndClosing from './fmeProcessReportTypeBodyAndClosing/fmeProcessReportTypeBodyAndClosing';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let fmeProcessReportType = angular.module('app.fmeProcessReportType', [
    'ui.router',
    'ui.bootstrap',
    fmeProcessReportTypeList.name,
    fmeProcessReportTypeGeneral.name,
    fmeProcessReportTypeIntroduction.name,
    fmeProcessReportTypeBodyAndClosing.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fmeprocessreporttype', {
                "abstract": true,
                "url":      '/fmeprocessreporttype',
                "template": '<fmeprocessreporttype></fmeprocessreporttype>'
            });
    })
    .directive('fmeprocessreporttype', fmeProcessReportTypeComponent)
    .factory('fmeProcessReportTypeDomain', fmeProcessReportTypeDomain.factory)
    .factory('fmeProcessReportTypeService', fmeProcessReportTypeService.factory);

export default fmeProcessReportType;