// LINT_TAG 18749B00C10B8A10E32A7F515A0BEAD805E052AB64DCD66B704590359CF9725C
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