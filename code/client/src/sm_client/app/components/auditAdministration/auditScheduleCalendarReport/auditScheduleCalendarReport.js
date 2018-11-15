// LINT_TAG 5E22B63B0E754C3E667276135A149E958B8A9ADDFED6F24A779E39640D0874BD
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