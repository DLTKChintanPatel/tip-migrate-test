// LINT_TAG 26EAD610744C52D738E1B7153380377F0FD03A328BD773A2CCAF290187046565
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
import clauseCodeFindForm from '../../../common/clauseCodeFindForm/clauseCodeFindForm';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaUi/tipqaUi';

let partgroupclauseCoderelation = angular.module('partgroupclausecoderelation', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'grid', 'pivotgrid', clauseCodeFindForm.name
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
