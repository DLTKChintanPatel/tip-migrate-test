// LINT_TAG 915C8D92617BD713B63D88458DC782EF1D5866E60E3175397D5D46A3A5326C7C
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
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let amToCaRelationReport = angular.module( 'amtocarelationreport', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name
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