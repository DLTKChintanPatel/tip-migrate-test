// LINT_TAG 65AB740A8BAEF6A5B3AF5D20DB269DD699FCE2FD1F1B8776CFD25412F4AEACB9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import transactionLogComponent from './transactionLog.component.js';
import transactionLogDomain from './transactionLog.domain';
import transactionLogService from './transactionLog.svc';
import 'angular-ui-sortable';
import transactionLogQuery from './transactionLogQuery/transactionLogQuery';
import transactionLogList from './transactionLogList/transactionLogList';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let transactionLog = angular.module( 'app.transactionlog', [
    'ui.router',
    'ui.bootstrap',  
    transactionLogQuery.name , 
    transactionLogList.name, 
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.transactionlog', {
                "abstract": true,
                "url":      '/transactionlog',
                params: {
                    accessType: null,
                },
                "template": '<transactionlog></transactionlog>'
            } );
    } )
    .directive( 'transactionlog', transactionLogComponent )
    .factory( 'transactionlogdomain', transactionLogDomain.factory )
    .factory( 'transactionlogservice', transactionLogService.factory );
export default transactionLog;