// LINT_TAG BDF40DAA93956FF4CADF6766BED380EA37096D72676B89EEAC0EE5D5A36EC5BC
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