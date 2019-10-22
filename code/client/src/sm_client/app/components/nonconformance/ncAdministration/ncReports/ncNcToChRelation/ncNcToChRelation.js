// LINT_TAG 202057890CF90A876084140DDB4872194A1543940FB5F34B0EAA67842841F196
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncNcToChRelationComponent from './ncNcToChRelation.component';
import ncNcToChRelationService from './ncNcToChRelation.svc';

let ncnctochrelation = angular.module( 'ncnctochrelation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncreports.ncnctochrelation', {
                //"abstract": true,
                "url":      '/ncnctochrelation',
                "template": '<ncnctochrelation></ncnctochrelation>'
            } );
    } )
    .directive( 'ncnctochrelation', ncNcToChRelationComponent )
    .factory( 'ncNcToChRelationService', ncNcToChRelationService.factory );
export default ncnctochrelation;