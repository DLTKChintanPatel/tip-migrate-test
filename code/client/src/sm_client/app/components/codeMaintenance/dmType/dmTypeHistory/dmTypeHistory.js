// LINT_TAG 80D5F61C97B36DD5353124704F1D7AE52DF60DBDFB625634F6B789FA4AB950D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTypeHistoryComponent from './dmTypeHistory.component';
import dmTypeHistoryService from './dmTypeHistory.svc';

let dmtypehistory = angular.module( 'dmtypehistory', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypehistory', {
                "url":      '/history',
                "template": '<dmtypehistory></dmtypehistory>'
            } );
    } )
    .directive( 'dmtypehistory', dmTypeHistoryComponent )
    .factory( 'dmTypeHistoryService', dmTypeHistoryService.factory );
export default dmtypehistory;