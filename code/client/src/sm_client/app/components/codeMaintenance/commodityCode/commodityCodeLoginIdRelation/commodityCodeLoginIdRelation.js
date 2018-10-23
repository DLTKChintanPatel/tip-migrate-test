// LINT_TAG 2264911F82D5D30C9BDD9CBA79818AAF5E009A4C6DDF01C50DB7ED62E3CEC3E4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import commodityCodeLoginIdRelationComponent from './commodityCodeLoginIdRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import commodityCodeLoginIdRelationService from './commodityCodeLoginIdRelation.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import PivotGrid from '../../../pivotGrid/pivotGrid';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaUi/tipqaUi';

let commoditycodeloginIdrelation = angular.module('commoditycodeloginidrelation', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'grid', 'pivotgrid', loginIdFindForm.name
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.commoditycode.commoditycodeloginidrelation', {
                url: '/commoditycodeloginidrelation',
                template: '<commoditycodeloginidrelation></commoditycodeloginidrelation>'
            });
    })
.directive('commoditycodeloginidrelation', commodityCodeLoginIdRelationComponent)
.factory('commodityCodeLoginIdRelationService', commodityCodeLoginIdRelationService.factory);

export default commoditycodeloginIdrelation;
