// LINT_TAG EC88110018A2F45AA1D3B974943CF95226B0B7B5C5194AD9B302A5EF46F98057
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTypeCategoryRelationComponent from './dmTypeCategoryRelation.component';
import dmTypeCategoryRelationService from './dmTypeCategoryRelation.svc';

let dmtypecategoryrelation = angular.module( 'dmtypecategoryrelation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypecategoryrelation', {
                //"abstract": true,
                "url":      '/catyperelation',
                "template": '<dmtypecategoryrelation></dmtypecategoryrelation>'
            } );
    } )
    .directive( 'dmtypecategoryrelation', dmTypeCategoryRelationComponent )
    .factory( 'dmTypeCategoryRelationService', dmTypeCategoryRelationService.factory );
export default dmtypecategoryrelation;