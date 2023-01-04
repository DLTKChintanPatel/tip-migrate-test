'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import dmActionHistoryComponent from './dmActionHistory.component';
import dmActionHistoryService from './dmActionHistory.svc';

let dmActionHistory = angular.module('dmactionhistory', [
    'ui.router','dx','ngSanitize','app.common','grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess.dmactionhistory', {
                url: '/dmactionhistory',
                template: '<dmactionhistory></dmactionhistory>',
            });
    })
.directive('dmactionhistory', dmActionHistoryComponent)
.factory('dmActionHistoryService', dmActionHistoryService.factory);

export default dmActionHistory;