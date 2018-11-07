// LINT_TAG 3B68F8EF2DDD92C8A373A25DC3363A6F7D815DBFF1E515BB7D6D1324097959BB

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import auditAdministrationComponent from './auditAdministration.component';
import auditAdministrationDomain from './auditAdministration.domain';
import amCommodityToCommonCrit from './commodityToCommonCrit/amCommodityToCommonCrit/amCommodityToCommonCrit';
import amCommodityCodeList from './commodityToCommonCrit/amCommodityCodeList/amCommodityCodeList';
import amCommodityQuery from './commodityToCommonCrit/amCommodityQuery/amCommodityQuery';
import amProcessToCommonCrit from './processToCommonCrit/amProcessToCommonCrit/amProcessToCommonCrit';
import amProcessQuery from './processToCommonCrit/amProcessQuery/amProcessQuery';
import amProcessCodeList from './processToCommonCrit/amProcessCodeList/amProcessCodeList';
import amPartGroupQuery from './partGroupToCommonCrit/amPartGroupQuery/amPartGroupQuery';
import amPartGroupList from './partGroupToCommonCrit/amPartGroupList/amPartGroupList';
import amToCaRelationReport from './amToCaRelationReport/amToCaRelationReport';
import auditCompletionReport from './auditCompletionReport/auditCompletionReport';
import auditScheduleReport from './auditScheduleReport/auditScheduleReport';
import auditScheduleCalendarReport from './auditScheduleCalendarReport/auditScheduleCalendarReport';
import 'angular-ui-sortable';

let auditadministration = angular.module('app.auditadministration', [
        'ui.router',
        'ui.bootstrap',
        amCommodityToCommonCrit.name,
        amCommodityCodeList.name,
        amCommodityQuery.name,
        amProcessToCommonCrit.name,
        amProcessQuery.name,
        amProcessCodeList.name,
        amToCaRelationReport.name,
        auditCompletionReport.name,
        amPartGroupQuery.name,
        amPartGroupList.name,
        auditScheduleReport.name,
        auditScheduleCalendarReport.name,
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditadministration', {
                abstract: true,
                url: '/auditadministration',
                template: '<auditadministration></auditadministration>'
            });
    })
    .directive('auditadministration', auditAdministrationComponent)
    .factory('auditadministrationdomain', auditAdministrationDomain.factory);
export default auditadministration;
