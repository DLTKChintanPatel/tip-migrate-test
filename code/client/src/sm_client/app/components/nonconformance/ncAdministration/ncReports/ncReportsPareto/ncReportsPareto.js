// LINT_TAG E95A6C86B60B4A3E713DF2F2235EA2D07E0CDC5DAB4F6194084A4C4938565290
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncReportsParetoComponent from './ncReportsPareto.component';
import ncReportsParetoService from './ncReportsPareto.svc';
import LocationFindForm from '../../../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../../../common/projectFindForm/projectFindForm';
import ContractFindForm from '../../../../common/contractFindForm/contractFindForm';

let ncreportspareto = angular.module( 'ncreportspareto', [
    'ui.router',
    'ui.bootstrap',
    LocationFindForm.name, partNumberFindForm.name, ProgramFindForm.name,
    FactoryFindForm.name, ProjectFindForm.name, ContractFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncreports.ncreportspareto', {
                //"abstract": true,
                "url":      '/ncreportspareto',
                "template": '<ncreportspareto></ncreportspareto>'
            } );
    } )
    .directive( 'ncreportspareto', ncReportsParetoComponent )
    .factory( 'ncReportsParetoService', ncReportsParetoService.factory );
export default ncreportspareto;