// LINT_TAG 1373F83E52385D298FB9382D9F57CAC8A989E4A1F9C95B1CA6189D89D7B257B5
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