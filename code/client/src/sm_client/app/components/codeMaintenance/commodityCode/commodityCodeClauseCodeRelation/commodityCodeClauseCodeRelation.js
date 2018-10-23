// LINT_TAG 99A52051731BD64BAF83113A8DE0C9B3608B7A49211494419D30F645DB67F36C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import commodityCodeClauseCodeRelationComponent from './commodityCodeClauseCodeRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import commodityCodeClauseCodeRelationService from './commodityCodeClauseCodeRelation.svc';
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
