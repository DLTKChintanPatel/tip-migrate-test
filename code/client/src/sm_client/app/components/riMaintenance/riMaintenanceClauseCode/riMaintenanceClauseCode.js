// LINT_TAG 5C302955BE3CEDF04076958A607AFB0DBA8D06F6F011735E3D3AC21A3B3ACC01
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riMaintenanceClauseCodeComponent from './riMaintenanceClauseCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riMaintenanceClauseCodeService from './riMaintenanceClauseCode.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import PivotGrid from '../../pivotGrid/pivotGrid';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaUi/tipqaUi';

let rimaintenanceclauseCode = angular.module('rimaintenanceclausecode', [
    'ui.router','dx','ngSanitize','app.common','attachmentBar', 'ui.sortable', 'grid', 'pivotgrid'
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.rimaintenance.rimaintenanceclausecode', {
                url: '/rimaintenanceclausecode',
                template: '<rimaintenanceclausecode></rimaintenanceclausecode>'
            });
    })
.directive('rimaintenanceclausecode', riMaintenanceClauseCodeComponent)
.factory('riMaintenanceClauseCodeService', riMaintenanceClauseCodeService.factory);

export default rimaintenanceclauseCode;
