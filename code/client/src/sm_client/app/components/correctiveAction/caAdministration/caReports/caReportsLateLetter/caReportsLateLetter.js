// LINT_TAG F601639F7F284DB981ADD2B8AF7F789165FC0190D34B3E83C8D7F321F6166419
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

let careportslateletter = angular.module( 'careportslateletter', [
    'ui.router',
    'ui.bootstrap',
    LocationFindForm.name, partNumberFindForm.name, ProgramFindForm.name,
    FactoryFindForm.name, ProjectFindForm.name, ContractFindForm.name,
    SupplierFindForm.name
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
