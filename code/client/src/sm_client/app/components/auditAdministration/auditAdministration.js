// LINT_TAG EB10547783B0F15313C8CED2EF1808EC8C8ED94F87D72B87F42F80A0ABC3887E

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
