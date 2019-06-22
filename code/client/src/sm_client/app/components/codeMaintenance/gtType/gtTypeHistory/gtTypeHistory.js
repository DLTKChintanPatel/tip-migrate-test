// LINT_TAG 80D5F61C97B36DD5353124704F1D7AE52DF60DBDFB625634F6B789FA4AB950D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtTypeHistoryComponent from './gtTypeHistory.component';
import gtTypeHistoryService from './gtTypeHistory.svc';

let gttypehistory = angular.module( 'gttypehistory', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gttype.gttypehistory', {
                "url":      '/history',
                "template": '<gttypehistory></gttypehistory>'
            } );
    } )
    .directive( 'gttypehistory', gtTypeHistoryComponent )
    .factory( 'gtTypeHistoryService', gtTypeHistoryService.factory );
export default gttypehistory;