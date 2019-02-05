// LINT_TAG 55F7811CAFBF087435A170D8AAC955D05C1CB2A2689176979BE79D98922018A7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import transactionLogListComponent from './transactionLogList.component';
import transactionLogListService from './transactionLogList.svc';

let transactionLogList = angular.module( 'transactionloglist', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.transactionlog.transactionloglist', {
                //"abstract": true,
                "url":      '/transactionloglist',
                "template": '<transactionloglist></transactionloglist>'
            } );
    } )
    .directive( 'transactionloglist', transactionLogListComponent )
    .factory( 'transactionLogListService', transactionLogListService.factory );
export default transactionLogList;