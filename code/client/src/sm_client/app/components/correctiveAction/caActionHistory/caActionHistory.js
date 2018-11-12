// LINT_TAG 98C853A86261BE187DDF615AE6913D214F6E5B6288F612CDAFFD2633A67F9A3D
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
