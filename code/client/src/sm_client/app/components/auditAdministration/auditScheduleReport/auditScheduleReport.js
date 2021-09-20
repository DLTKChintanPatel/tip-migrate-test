// LINT_TAG 63C43B34B0129EA55012B6C237EC94B5731198ADE6936C5DC4C00443D9FB8945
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
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let auditScheduleReport = angular.module( 'auditschedulereport', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name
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