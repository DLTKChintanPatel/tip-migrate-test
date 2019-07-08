// LINT_TAG C0EF6921F23C58239B723FE67D3CC78BB5F1EFE94F11463E8DC62360BE7DECC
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
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let ncActionHistory = angular.module('ncactionhistory', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncactionhistory', {
                "url":      '/ncactionhistory',
                "template": '<ncactionhistory></ncactionhistory>',
            });
    })
    .directive('ncactionhistory', ncActionHistoryComponent)
    .factory('ncActionHistoryService', ncActionHistoryService.factory);

export default ncActionHistory;