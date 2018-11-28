// LINT_TAG CBC53D51E51A6BC118EBD12A8F73BFD54D25FEE0EE48EFC96454CE7B5C10E348
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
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
