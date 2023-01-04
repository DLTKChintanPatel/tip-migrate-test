// LINT_TAG 293F3E57FE32ED15FD80C8A8AA3B648B4E5A8AD203954A117EFAB966DD0EC670
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import chActionHistoryComponent from './chActionHistory.component';
import chActionHistoryService from './chActionHistory.svc';
// import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let chActionHistory = angular.module('chactionhistory', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    // 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chactionhistory', {
                "url":      '/chactionhistory',
                "template": '<chactionhistory></chactionhistory>',
            });
    })
    .directive('chactionhistory', chActionHistoryComponent)
    .factory('chActionHistoryService', chActionHistoryService.factory);

export default chActionHistory;