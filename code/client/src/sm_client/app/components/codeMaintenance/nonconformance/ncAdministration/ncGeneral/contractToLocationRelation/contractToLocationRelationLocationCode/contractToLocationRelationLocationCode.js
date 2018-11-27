// LINT_TAG 3C3583AB41FD0A81C624F75FF45EB610EE04930FC845C532511AC40FBE7108C5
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