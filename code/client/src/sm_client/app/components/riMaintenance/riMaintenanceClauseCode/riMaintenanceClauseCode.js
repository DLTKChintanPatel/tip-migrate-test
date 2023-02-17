// LINT_TAG A88CB3F627F399F2D260A12E9AF595E7C083CEFCEAA70617010FD526714C6E66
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
    'ui.router','dx','ngSanitize','app.common','attachmentBar', 'ui.sortable', 'grid', PivotGrid.name
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimaintenance.rimaintenanceclausecode', {
                url: '/rimaintenanceclausecode',
                template: '<rimaintenanceclausecode></rimaintenanceclausecode>'
            });
    })
.directive('rimaintenanceclausecode', riMaintenanceClauseCodeComponent)
.factory('riMaintenanceClauseCodeService', riMaintenanceClauseCodeService.factory);

export default rimaintenanceclauseCode;
