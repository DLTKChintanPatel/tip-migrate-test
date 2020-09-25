// LINT_TAG 55FB85AE82EBEE3A6AA091E3E0DCB238313797ECFEA703FD93447084F95474AE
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