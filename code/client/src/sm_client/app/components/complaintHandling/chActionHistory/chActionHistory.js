// LINT_TAG 17AC98DFF0A37C3221CE2479683A95FF536B541870120BB22094D5313EF6E06B
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import chActionHistoryComponent from './chActionHistory.component';
import chActionHistoryService from './chActionHistory.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let chActionHistory = angular.module('chactionhistory', [
    'ui.router','dx','ngSanitize','app.common','grid','infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chactionhistory', {
                url: '/chactionhistory',
                template: '<chactionhistory></chactionhistory>',
            });
    })
.directive('chactionhistory', chActionHistoryComponent)
.factory('chActionHistoryService', chActionHistoryService.factory);

export default chActionHistory;