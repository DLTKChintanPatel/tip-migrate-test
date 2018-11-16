// LINT_TAG FF2BAA757E4D72D03FE7408D9F2E19D0A0A7514EF15362F876BDEE58438D372B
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