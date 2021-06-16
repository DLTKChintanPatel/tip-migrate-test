// LINT_TAG 6D6B6CA8010CAD58EFE57365986BA039311865566BF0325C2EB461CEB1992EE1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import rskVoidListComponent from './rskVoidList.component';
import rskVoidListService from './rskVoidList.svc';

let rskvoidlist = angular.module( 'rskvoidlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rskvoid.rskvoidlist', {
                "url":      '/rskvoidlist',
                "template": '<rskvoidlist></rskvoidlist>'
            } );
    } )
    .directive( 'rskvoidlist', rskVoidListComponent )
    .factory( 'rskVoidListService', rskVoidListService.factory );
export default rskvoidlist;