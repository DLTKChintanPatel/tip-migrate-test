// LINT_TAG 7F8F2E0A94541C5D00A04361D9C93F0DEF0FA446FEDB1D19E79EFB2C6CF34BF0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../grid/grid';
import riMaintainLocByInspectionListComponent from './riMaintainLocByInspectionList.component';
import riMaintainLocByInspectionListService from './riMaintainLocByInspectionList.svc';

let riMaintainLocByInspectionList = angular.module('riMaintainLocByInspectionList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimaintainlocbyinspection.rimaintainlocbyinspectionlist', {
                url: '/rimaintainlocbyinspectionlist',
                template: '<rimaintainlocbyinspectionlist></rimaintainlocbyinspectionlist>'
            });
    })
.directive('rimaintainlocbyinspectionlist', riMaintainLocByInspectionListComponent)
.factory('riMaintainLocByInspectionListService', riMaintainLocByInspectionListService.factory);

export default riMaintainLocByInspectionList;
