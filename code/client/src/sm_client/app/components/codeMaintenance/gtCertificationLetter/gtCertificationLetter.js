// LINT_TAG AF09B793ADBC8A604B1B04100D73ED38B4CF1DFAC78D365E153D20F30362E164
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtCertificationLetterComponent from './gtCertificationLetter.component';
import gtCertificationLetterService from './gtCertificationLetter.svc';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import ProcessCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';


let gtCertificationLetter = angular.module( 'app.gtcertificationletter', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.codemaintenance.gtcertificationletter', {
                //"abstract": true,
                "url":      '/gtcertificationletter',
                "template": '<gtcertificationletter></gtcertificationletter>'
            } );
    } )
    .directive( 'gtcertificationletter', gtCertificationLetterComponent )
    .factory( 'gtCertificationLetterService', gtCertificationLetterService.factory );
export default gtCertificationLetter;