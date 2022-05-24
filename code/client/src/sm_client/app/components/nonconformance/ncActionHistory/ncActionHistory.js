// LINT_TAG 1358496CAC5E040C56926CB2167A5BA46347D772109D91B89C511936A4D9E433
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ncActionHistoryComponent from './ncActionHistory.component';
import ncActionHistoryService from './ncActionHistory.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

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