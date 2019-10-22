// LINT_TAG 627A5F4EE83BA9A00B54382D0F208DA069A6276DBD15884CC85FE1F31F0559B7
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