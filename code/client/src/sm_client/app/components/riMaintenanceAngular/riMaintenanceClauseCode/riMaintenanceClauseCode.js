// LINT_TAG F385EBBBC270A3CAB6840C109A06BB42A74E171E148359AC30AFEB6EC85E94A6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riMaintenanceClauseCodeComponent from './riMaintenanceClauseCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riMaintenanceClauseCodeService from './riMaintenanceClauseCode.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import PivotGrid from '../../pivotGrid/pivotGrid';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaui/tipqaUi';

let rimaintenanceclauseCode = angular.module('riMaintenanceClauseCode', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'attachmentBar', 'ui.sortable', 'grid', 'pivotgrid'
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimaintenance.rimaintenanceclausecode', {
                "url":      '/rimaintenanceclausecode',
                "template": '<rimaintenanceclausecode></rimaintenanceclausecode>'
            });
    })
    .directive('rimaintenanceclausecode', riMaintenanceClauseCodeComponent)
    .factory('riMaintenanceClauseCodeService', riMaintenanceClauseCodeService.factory);

export default rimaintenanceclauseCode;
