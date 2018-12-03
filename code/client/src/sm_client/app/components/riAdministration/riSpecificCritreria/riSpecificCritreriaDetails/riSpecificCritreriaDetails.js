'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import riSpecificCriteriaDetailComponent from './riSpecificCriteriaDetail.component';
import riSpecificCriteriaDetailService from './riSpecificCriteriaDetail.svc';

let riSpecificCriteriaDetail = angular.module('riSpecificCriteriaDetail', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rispecificcriteria.rispecificcriteriadetail', {
                url: '/rispecificcriteriadetail',
                template: '<rispecificcriteriadetail></rispecificcriteriadetail>'
            });
    })
.directive('rispecificcriteriadetail', riSpecificCriteriaDetailComponent)
.factory('riSpecificCriteriaDetailService', riSpecificCriteriaDetailService.factory);

export default riSpecificCriteriaDetail;