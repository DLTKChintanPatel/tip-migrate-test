// LINT_TAG 2F23B47208A5C0C90B08FB3973EA88F44EC635BE62E5C77119A53D8C784C3B42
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