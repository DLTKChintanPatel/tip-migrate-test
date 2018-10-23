// LINT_TAG D81F30150A69AC61A2C9DD97FE410E98A71365BA6B560D29E46B476A1CD4F04F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import partGroupClauseCodeRelationComponent from './partGroupClauseCodeRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import partGroupClauseCodeRelationService from './partGroupClauseCodeRelation.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import PivotGrid from '../../../pivotGrid/pivotGrid';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaUi/tipqaUi';

let partgroupclauseCoderelation = angular.module('partgroupclausecoderelation', [
    'ui.router','dx','ngSanitize','app.common','attachmentBar', 'ui.sortable', 'grid', 'pivotgrid'
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.partgroup.partgroupclausecoderelation', {
                url: '/partgroupclausecoderelation',
                template: '<partgroupclausecoderelation></partgroupclausecoderelation>'
            });
    })
.directive('partgroupclausecoderelation', partGroupClauseCodeRelationComponent)
.factory('partGroupClauseCodeRelationService', partGroupClauseCodeRelationService.factory);

export default partgroupclauseCoderelation;
