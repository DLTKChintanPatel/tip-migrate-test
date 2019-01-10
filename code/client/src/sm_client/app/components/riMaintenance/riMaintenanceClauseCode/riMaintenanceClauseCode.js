// LINT_TAG 6E58BAA6948FB8FFD9C7093315708ACD8D545E033317111EBB8999CB44225AB4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import commodityCodeClauseCodeRelationComponent from './riMaintenanceClauseCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import commodityCodeClauseCodeRelationService from './riMaintenanceClauseCode.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import PivotGrid from '../../../pivotGrid/pivotGrid';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaUi/tipqaUi';

let commoditycodeclauseCoderelation = angular.module('commoditycodeclausecoderelation', [
    'ui.router','dx','ngSanitize','app.common','attachmentBar', 'ui.sortable', 'grid', 'pivotgrid'
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.commoditycode.commoditycodeclausecoderelation', {
                url: '/commoditycodeclausecoderelation',
                template: '<commoditycodeclausecoderelation></commoditycodeclausecoderelation>'
            });
    })
.directive('commoditycodeclausecoderelation', commodityCodeClauseCodeRelationComponent)
.factory('commodityCodeClauseCodeRelationService', commodityCodeClauseCodeRelationService.factory);

export default commoditycodeclauseCoderelation;
