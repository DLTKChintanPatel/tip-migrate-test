// LINT_TAG F05B95BE63D6DF5A1F61D06F733D377841EAF05B956077FF6C571A00E2149F04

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
import amAuditTypeQuery from './auditTypeToCommonCrit/amAuditTypeQuery/amAuditTypeQuery';
import amAuditTypeList from './auditTypeToCommonCrit/amAuditTypeList/amAuditTypeList';
import amAuditTypeToCommonCrit from './auditTypeToCommonCrit/amAuditTypeToCommonCrit/amAuditTypeToCommonCrit';
import amPartGroupQuery from './partGroupToCommonCrit/amPartGroupQuery/amPartGroupQuery';
// import amPartGroupList from './partGroupToCommonCrit/amPartGroupList/amPartGroupList';
import amToCaRelationReport from './amToCaRelationReport/amToCaRelationReport';
import auditCompletionReport from './auditCompletionReport/auditCompletionReport';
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
        amAuditTypeQuery.name,
        amAuditTypeList.name,
        amAuditTypeToCommonCrit.name,
        amToCaRelationReport.name,
        auditCompletionReport.name,
        amPartGroupQuery.name,
        // amPartGroupList.name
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
