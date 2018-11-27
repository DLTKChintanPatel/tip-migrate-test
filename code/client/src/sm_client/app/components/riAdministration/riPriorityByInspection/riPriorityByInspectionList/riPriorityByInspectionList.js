// LINT_TAG D335C35BA833C0738EB576007CB4B8B9C3E4C172712D65ECD3BA53156E7FB61C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import riPriorityByInspectionListComponent from './riPriorityByInspectionList.component';
import riPriorityByInspectionListService from './riPriorityByInspectionList.svc';

let riPriorityByInspectionList = angular.module('riPriorityByInspectionList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybyinspection.riprioritybyinspectionlist', {
                url: '/riprioritybyinspectionlist',
                template: '<riprioritybyinspectionlist></riprioritybyinspectionlist>'
            });
    })
.directive('riprioritybyinspectionlist', riPriorityByInspectionListComponent)
.factory('riPriorityByInspectionListService', riPriorityByInspectionListService.factory);

export default riPriorityByInspectionList;
