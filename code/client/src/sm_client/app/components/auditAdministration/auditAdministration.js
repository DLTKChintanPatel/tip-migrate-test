// LINT_TAG E984F494B606C92468E5D7F22BC6D9B9BE3140D740FAE88C6D53A061C974B0FD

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
import amAuditTypeList from './auditTypeToCommonCrit/amAuditTypeList/amAuditTypeList';
import amAuditTypeToCommonCrit from './auditTypeToCommonCrit/amAuditTypeToCommonCrit/amAuditTypeToCommonCrit';
import amToCaRelationReport from './amToCaRelationReport/amToCaRelationReport';
import auditCompletionReport from './auditCompletionReport/auditCompletionReport';
// import amPartGroupQuery from './partGroupToCommonCrit/amPartGroupQuery/amPartGroupQuery';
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
        amAuditTypeList.name,
        amAuditTypeToCommonCrit.name,
        amToCaRelationReport.name,
        auditCompletionReport.name,
        // amPartGroupQuery.name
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
