// LINT_TAG B128CD84646078637F447A279501D8A56F52F4968CDC9E887016BDFBE96C70FA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import auditScheduleCalendarReportComponent from './auditScheduleCalendarReport.component';
import auditScheduleCalendarReportService from './auditScheduleCalendarReport.svc';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import ProcessCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';


let auditScheduleCalendarReport = angular.module( 'auditschedulecalendarreport', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.auditadministration.auditschedulecalendarreport', {
                //"abstract": true,
                "url":      '/auditschedulecalendarreport',
                "template": '<auditschedulecalendarreport></auditschedulecalendarreport>'
            } );
    } )
    .directive( 'auditschedulecalendarreport', auditScheduleCalendarReportComponent )
    .factory( 'auditScheduleCalendarReportService', auditScheduleCalendarReportService.factory );
export default auditScheduleCalendarReport;