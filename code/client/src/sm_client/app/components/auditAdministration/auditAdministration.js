// LINT_TAG 76E743BB27CE7362A21FC90C13D358D029B95BE09A3D29E7E0BDF6D1440211C3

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
        amAuditTypeQuery.name,
        amAuditTypeList.name,
        amAuditTypeToCommonCrit.name,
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
