// LINT_TAG 79FD4B4504F3E6209EAFCC50FEB2B01A9ABE849099B8BA9C916A230D2BC141B1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caReportsLateLetterComponent from './caReportsLateLetter.component';
import caReportsLateLetterService from './caReportsLateLetter.svc';
import LocationFindForm from '../../../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../../../common/projectFindForm/projectFindForm';
import ContractFindForm from '../../../../common/contractFindForm/contractFindForm';
import SupplierFindForm from '../../../../common/supplierFindForm/supplierFindForm';
import ReassigneeFindForm from '../../../../common/reassigneeFindForm/reassigneeFindForm';

let careportslateletter = angular.module( 'careportslateletter', [
    'ui.router',
    'ui.bootstrap',
    LocationFindForm.name, partNumberFindForm.name, ProgramFindForm.name,
    FactoryFindForm.name, ProjectFindForm.name, ContractFindForm.name,
    SupplierFindForm.name, ReassigneeFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.careports.careportslateletter', {
                //"abstract": true,
                "url":      '/careportslateletter',
                "template": '<careportslateletter></careportslateletter>'
            } );
    } )
    .directive( 'careportslateletter', caReportsLateLetterComponent )
    .factory( 'caReportsLateLetterService', caReportsLateLetterService.factory );
export default careportslateletter;
