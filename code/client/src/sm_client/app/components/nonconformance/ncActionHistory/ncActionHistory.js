// LINT_TAG 5327D8A508A6997EDC5511A734B828B1B0B6CEA9051611B03200EBFDF24E84B0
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