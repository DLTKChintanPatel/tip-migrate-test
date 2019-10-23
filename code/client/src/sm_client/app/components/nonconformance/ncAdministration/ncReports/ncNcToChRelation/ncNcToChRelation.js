// LINT_TAG FEE90F9EE1DC21252E5AF285E9AC0A1A6D1165D20E55C947202AB3040696FE10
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