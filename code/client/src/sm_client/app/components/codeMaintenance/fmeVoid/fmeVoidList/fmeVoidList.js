// LINT_TAG 2AEF4D021A3722399D432D3A551C88AEF980877DD04C8D813D71686E1E9F8F6F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeVoidListComponent from './fmeVoidList.component';
import fmeVoidListService from './fmeVoidList.svc';

let fmevoidlist = angular.module( 'fmevoidlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmevoid.fmevoidlist', {
                "url":      '/fmevoidlist',
                "template": '<fmevoidlist></fmevoidlist>'
            } );
    } )
    .directive( 'fmevoidlist', fmeVoidListComponent )
    .factory( 'fmeVoidListService', fmeVoidListService.factory );
export default fmevoidlist;