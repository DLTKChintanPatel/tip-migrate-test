// LINT_TAG AE3305E84FE0B9B5325E60DC69BD272F3060E9137A250C22090A9FBF00D59E5C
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
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'attachmentBar', 'ui.sortable', 'grid', PivotGrid.name
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.partgroup.partgroupclausecoderelation', {
                "url":      '/partgroupclausecoderelation',
                "template": '<partgroupclausecoderelation></partgroupclausecoderelation>'
            });
    })
    .directive('partgroupclausecoderelation', partGroupClauseCodeRelationComponent)
    .factory('partGroupClauseCodeRelationService', partGroupClauseCodeRelationService.factory);

export default partgroupclauseCoderelation;
