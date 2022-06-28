// LINT_TAG C247526FBBFB0817576125635A9AD4E2FEFFD4A7885623B7677452C9D7F3B632

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import auditAdministrationComponent from './auditAdministration.component';
import auditAdministrationDomain from './auditAdministration.domain';
import amToCaRelationReport from './amToCaRelationReport/amToCaRelationReport';
import auditCompletionReport from './auditCompletionReport/auditCompletionReport';
import auditScheduleReport from './auditScheduleReport/auditScheduleReport';
import auditScheduleCalendarReport from './auditScheduleCalendarReport/auditScheduleCalendarReport';
// import auditObjectiveComments from './auditObjectiveComments/auditObjectiveComments';
import amType from './amType/amType';
import amEscalation from './amEscalation/amEscalation';
// import amPassFailCode from './amPassFailCode/amPassFailCode';
import 'angular-ui-sortable';

let auditadministration = angular.module('app.auditadministration', [
        'ui.router',
        'ui.bootstrap',
        amToCaRelationReport.name,
        auditCompletionReport.name,
        auditScheduleReport.name,
        auditScheduleCalendarReport.name,
        amType.name,
        // auditObjectiveComments.name,
        amEscalation.name,
        // amPassFailCode.name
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
