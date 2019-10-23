// LINT_TAG FC74D18965AB50BECBF277EA289B4D1DF264C7962192351724E3D537C615AEC6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncNcToCaRelationComponent from './ncNcToCaRelation.component';
import ncNcToCaRelationService from './ncNcToCaRelation.svc';

let ncnctocarelation = angular.module( 'ncnctocarelation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncreports.ncnctocarelation', {
                //"abstract": true,
                "url":      '/ncnctocarelation',
                "template": '<ncnctocarelation></ncnctocarelation>'
            } );
    } )
    .directive( 'ncnctocarelation', ncNcToCaRelationComponent )
    .factory( 'ncNcToCaRelationService', ncNcToCaRelationService.factory );
export default ncnctocarelation;