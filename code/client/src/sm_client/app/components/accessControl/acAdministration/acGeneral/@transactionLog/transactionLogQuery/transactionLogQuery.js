// LINT_TAG BE29C958A1CA3E5E20025B924D32BACB7EB56C2D6F04266F41C3728AD9BC4A0C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../../grid/grid';
import transactionLogComponent from './transactionLogQuery.component';
import transactionLogqueryService from './transactionLogQuery.svc';

let transactionLogquery = angular.module('transactionLogquery', [
	'ui.router','dx','grid', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.transactionLog.transactionLogquery', {
                url: '/transactionLogquery',
                template: '<transactionLogquery></transactionLogquery>'
            });
    })
.directive('transactionLogquery', transactionLogComponent)
.factory('transactionLogqueryService', transactionLogqueryService.factory);

export default transactionLogquery;