// LINT_TAG 9231AD1078A1E4773B3D3AD426A35076491CD31498A89F4CE945F702FD5F45D4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import TransactionLogComponent from './transactionLog.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import transactionLogquery from './transactionLogQuery/transactionLogQuery';
import TransactionLogService from './transactionLog.svc';
import TransactionLog from './transactionLog.domain';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let transactionLog = angular.module('app.transactionLog', [
    'ui.router',
    'ui.bootstrap',
    transactionLogquery.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{ 
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.transactionLog', {
                abstract: true,
                url: '/transactionlog',
                template: '<transactionlog></transactionlog>'
            });
    })
.directive('transactionlog', TransactionLogComponent)
.factory('transactionLogDomain', TransactionLog.factory)
.factory('transactionLogService', TransactionLogService.factory)
export default transactionLog;