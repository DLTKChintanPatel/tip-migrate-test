// LINT_TAG 9A42A4347A18754811AE9F4A84884071B7751F81EEBB89BA321F9BD0A5970FE0
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import caActionHistoryComponent from './caActionHistory.component';
import caActionHistoryService from './caActionHistory.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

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
