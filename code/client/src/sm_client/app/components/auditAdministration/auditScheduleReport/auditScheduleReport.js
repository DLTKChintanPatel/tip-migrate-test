// LINT_TAG BC62835E9F2195B03EE68AA3EEDFA07B6F90776CB7F9AF5924A6D43FC8296405
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import auditScheduleReportComponent from './auditScheduleReport.component';
import auditScheduleReportService from './auditScheduleReport.svc';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import ProcessCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';


let auditScheduleReport = angular.module( 'auditschedulereport', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.auditadministration.auditschedulereport', {
                //"abstract": true,
                "url":      '/auditschedulereport',
                "template": '<auditschedulereport></auditschedulereport>'
            } );
    } )
    .directive( 'auditschedulereport', auditScheduleReportComponent )
    .factory( 'auditScheduleReportService', auditScheduleReportService.factory );
export default auditScheduleReport;