// LINT_TAG 99E62DDD9F6DD5A610988E57994750655E5BA012B5D21A0339F6A2EC2224EA42
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import apqVoidListComponent from './apqVoidList.component';
import apqVoidListService from './apqVoidList.svc';

let apqvoidlist = angular.module( 'apqvoidlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.apqvoid.apqvoidlist', {
                "url":      '/apqvoidlist',
                "template": '<apqvoidlist></apqvoidlist>'
            } );
    } )
    .directive( 'apqvoidlist', apqVoidListComponent )
    .factory( 'apqVoidListService', apqVoidListService.factory );
export default apqvoidlist;