// LINT_TAG AD04EDE776CFE52AFA7B8F8DAB841D90BE3A2FAD996030B30E142DED5B860918
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import contractToLocationRelationLocationCodeComponent from './contractToLocationRelationLocationCode.component';
import contractToLocationRelationLocationCodeService from './contractToLocationRelationLocationCode.svc';
import LocationFindForm from '../../../../../common/locationFindForm/locationFindForm';

let contracttolocationrelationlocationcode = angular.module( 'contracttolocationrelationlocationcode', [
    'ui.router',
    'ui.bootstrap',
    LocationFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.contracttolocationrelation.contracttolocationrelationlocationcode', {
                //"abstract": true,
                "url":      '/contracttolocationrelationlocationcode',
                "template": '<contracttolocationrelationlocationcode></contracttolocationrelationlocationcode>'
            } );
    } )
    .directive( 'contracttolocationrelationlocationcode', contractToLocationRelationLocationCodeComponent )
    .factory( 'contractToLocationRelationLocationCodeService', contractToLocationRelationLocationCodeService.factory );
export default contracttolocationrelationlocationcode;