// LINT_TAG 6F77E9985E1B749B5FF16B283DD4D8BDEFE4F93BCEED05C5FAEF1F47461C2ACB
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncActionHistoryComponent from './ncActionHistory.component';
import ncActionHistoryService from './ncActionHistory.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let ncActionHistory = angular.module('ncactionhistory', [
    'ui.router','dx','ngSanitize','app.common','grid','infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncactionhistory', {
                url: '/ncactionhistory',
                template: '<ncactionhistory></ncactionhistory>',
            });
    })
.directive('ncactionhistory', ncActionHistoryComponent)
.factory('ncActionHistoryService', ncActionHistoryService.factory);

export default ncActionHistory;