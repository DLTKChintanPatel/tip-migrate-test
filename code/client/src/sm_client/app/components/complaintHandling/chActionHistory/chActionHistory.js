// LINT_TAG 14F767BAD92ECA556FB014D35617823D9C015CE29169B7AD3CFB7FD60F66D720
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