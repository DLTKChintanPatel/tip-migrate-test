// LINT_TAG 54DEB4BAF50B2B03801CB5DD9AF5DA5F01C88845B9132597C76F1B8DD804E3AE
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
    'ui.bootstrap'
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