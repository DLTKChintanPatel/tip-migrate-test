// LINT_TAG E2A57E9C1EFFAF6249E08CAC8B5D94663FAB1653B7A7B8FD683B5125DF3221B0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../grid/grid';
import riPriorityByInspectionDetailComponent from './riPriorityByInspectionDetail.component';
import riPriorityByInspectionDetailService from './riPriorityByInspectionDetail.svc';

let riPriorityByInspectionDetail = angular.module('riPriorityByInspectionDetail', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybyinspection.riprioritybyinspectiondetail', {
                url: '/riprioritybyinspectiondetail',
                params: {
                    redirectToState: null
                },
                template: '<riprioritybyinspectiondetail></riprioritybyinspectiondetail>'
            });
    })
.directive('riprioritybyinspectiondetail', riPriorityByInspectionDetailComponent)
.factory('riPriorityByInspectionDetailService', riPriorityByInspectionDetailService.factory);

export default riPriorityByInspectionDetail;
