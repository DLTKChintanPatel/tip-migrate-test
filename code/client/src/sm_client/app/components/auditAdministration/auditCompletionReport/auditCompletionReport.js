'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import auditCompletionReportComponent from './auditCompletionReport.component';
import auditCompletionReportService from './auditCompletionReport.svc';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import ProcessCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';


let auditCompletionReport = angular.module( 'auditcompletionreport', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.auditadministration.auditcompletionreport', {
                //"abstract": true,
                "url":      '/auditcompletionreport',
                "template": '<auditcompletionreport></auditcompletionreport>'
            } );
    } )
    .directive( 'auditcompletionreport', auditCompletionReportComponent )
    .factory( 'auditCompletionReportService', auditCompletionReportService.factory );
export default auditCompletionReport;