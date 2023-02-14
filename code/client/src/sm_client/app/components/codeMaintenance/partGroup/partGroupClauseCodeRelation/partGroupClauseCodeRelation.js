// LINT_TAG B3CC2F963437C6C7F0C9F704794222F5B18507E423A776DCBDEB540362A709B1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import partGroupClauseCodeRelationComponent from './partGroupClauseCodeRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import partGroupClauseCodeRelationService from './partGroupClauseCodeRelation.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import PivotGrid from '../../../pivotGrid/pivotGrid';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaui/tipqaUi';

let partgroupclauseCoderelation = angular.module('partgroupclausecoderelation', [
    'ui.router','dx','ngSanitize','app.common','attachmentBar', 'ui.sortable', 'grid', PivotGrid.name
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
