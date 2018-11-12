// LINT_TAG DC2B3028B766EE52D2A0462A07FEB826C9D05BC2E002E51AEEB235C90E43545A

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
