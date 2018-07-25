'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import specificCriteriaDetailComponent from './specificCriteriaDetail.component';
import specificCriteriaDetailService from './specificCriteriaDetail.svc';

let specificCriteriaDetail = angular.module('specificCriteriaDetail', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.specificcriteria.specificcriteriadetail', {
                url: '/specificcriteriadetail',
                template: '<specificcriteriadetail></specificcriteriadetail>'
            });
    })
.directive('specificcriteriadetail', specificCriteriaDetailComponent)
.factory('specificCriteriaDetailService', specificCriteriaDetailService.factory);

export default specificCriteriaDetail;