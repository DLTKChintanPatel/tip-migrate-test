'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import amToCaRelationReportComponent from './amToCaRelationReport.component';
import amToCaRelationReportService from './amToCaRelationReport.svc';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import ProcessCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';


let amToCaRelationReport = angular.module( 'amtocarelationreport', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.auditadministration.amtocarelationreport', {
                //"abstract": true,
                "url":      '/amtocarelationreport',
                "template": '<amtocarelationreport></amtocarelationreport>'
            } );
    } )
    .directive( 'amtocarelationreport', amToCaRelationReportComponent )
    .factory( 'amToCaRelationReportService', amToCaRelationReportService.factory );
export default amToCaRelationReport;