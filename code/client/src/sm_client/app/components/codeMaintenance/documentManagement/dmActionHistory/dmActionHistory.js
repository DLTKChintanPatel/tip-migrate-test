'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import dmActionHistoryComponent from './dmActionHistory.component';
import dmActionHistoryService from './dmActionHistory.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';

let dmActionHistory = angular.module('dmactionhistory', [
    'ui.router','dx','ngSanitize','app.common','grid','infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmactionhistory', {
                url: '/dmactionhistory',
                template: '<dmactionhistory></dmactionhistory>',
            });
    })
.directive('dmactionhistory', dmActionHistoryComponent)
.factory('dmActionHistoryService', dmActionHistoryService.factory);

export default dmActionHistory;