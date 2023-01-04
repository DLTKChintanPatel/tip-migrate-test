// LINT_TAG 87D12AF3746CAAB7F91DAFF48721E519FECC55A6F3E0BB5B81945B6E0C674B04
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import commodityCodeClauseCodeRelationComponent from './commodityCodeClauseCodeRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import commodityCodeClauseCodeRelationService from './commodityCodeClauseCodeRelation.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import PivotGrid from '../../../pivotGrid/pivotGrid';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaui/tipqaUi';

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
