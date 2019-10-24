// LINT_TAG 82C3F00F209A691AAAA91B00AC9335ECC94DD53F7B1DD8FD1D1D542040927DD2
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