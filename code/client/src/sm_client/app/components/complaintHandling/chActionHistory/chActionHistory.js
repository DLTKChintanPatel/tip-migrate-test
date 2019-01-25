// LINT_TAG 8A91329EB9C3C4E1BE4F9A8B631904F2F7060E921ACB4CA6D24CD3B8ACEDFCC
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