// LINT_TAG DA00CFF5A674CADF8ADA3AF040BC08D4F50373E70E4E140550D11404F0A9DBB8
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
