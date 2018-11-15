// LINT_TAG 2F5D10B6F8E3DEC303C744A5FD067D4F5C42CD9D36B822A9744412E51200FBAF
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caActionHistoryComponent from './caActionHistory.component';
import caActionHistoryService from './caActionHistory.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let caActionHistory = angular.module('caactionhistory', [
    'ui.router','dx','ngSanitize','app.common','grid','infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.caactionhistory', {
                url: '/caactionhistory',
                template: '<caactionhistory></caactionhistory>',
            });
    })
.directive('caactionhistory', caActionHistoryComponent)
.factory('caActionHistoryService', caActionHistoryService.factory);

export default caActionHistory;
