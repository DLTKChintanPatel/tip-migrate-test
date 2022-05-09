// LINT_TAG 2F0B5B6129BAF500B408258C27782E7C3581A7846F7D84E5FCC1A9BD31EF5693
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../grid/grid';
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
