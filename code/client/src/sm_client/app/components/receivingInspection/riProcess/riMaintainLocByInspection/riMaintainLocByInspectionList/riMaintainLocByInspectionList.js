// LINT_TAG 49E535A15576D991ED2E737794FC83873CC0CF95A295F028F61ACF083BD86CD3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
