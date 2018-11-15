// LINT_TAG A3C9DA66DBDF0B0CDBB04E1C040C56BE7802E49E407C8F19AFA15AE8E6302C12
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