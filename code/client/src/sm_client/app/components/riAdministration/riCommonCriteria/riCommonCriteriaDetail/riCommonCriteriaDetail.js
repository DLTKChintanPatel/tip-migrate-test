// LINT_TAG F14DA4DDD947EAF7DC00C27F76CE8DCBD6336C183F0FC161BCE5C2421B9EE42F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import riCommonCriteriaDetailComponent from './riCommonCriteriaDetail.component';
import riCommonCriteriaDetailService from './riCommonCriteriaDetail.svc';

let riCommonCriteriaDetail = angular.module('riCommonCriteriaDetail', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.ricommoncriteria.ricommoncriteriadetail', {
                url: '/ricommoncriteriadetail',
                template: '<ricommoncriteriadetail></ricommoncriteriadetail>',
            });
    })
.directive('ricommoncriteriadetail', riCommonCriteriaDetailComponent)
.factory('riCommonCriteriaDetailService', riCommonCriteriaDetailService.factory);

export default riCommonCriteriaDetail;