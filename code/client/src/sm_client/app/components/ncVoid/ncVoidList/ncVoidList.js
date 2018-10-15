// LINT_TAG 1055FA0EFF7345B1FC89DBB456DC004EE078275B2A5E74EE50A25E26F7215B1A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncVoidListComponent from './ncVoidList.component';
import ncVoidListService from './ncVoidList.svc';

let ncvoidlist = angular.module( 'ncvoidlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncvoid.ncvoidlist', {
                //"abstract": true,
                "url":      '/ncvoidlist',
                "template": '<ncvoidlist></ncvoidlist>'
            } );
    } )
    .directive( 'ncvoidlist', ncVoidListComponent )
    .factory( 'ncVoidListService', ncVoidListService.factory );
export default ncvoidlist;