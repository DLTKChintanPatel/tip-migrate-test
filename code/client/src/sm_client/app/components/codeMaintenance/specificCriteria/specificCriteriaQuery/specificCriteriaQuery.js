'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import specificCriteriaQueryComponent from './specificCriteriaQuery.component';
import specificCriteriaQueryService from './specificCriteriaQuery.svc';

let specificCriteriaQuery = angular.module('specificCriteriaQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.specificcriteria.specificcriteriaquery', {
                url: '/specificcriteriaquery',
                template: '<specificcriteriaquery></specificcriteriaquery>'
            });
    })
.directive('specificcriteriaquery', specificCriteriaQueryComponent)
.factory('specificCriteriaQueryService', specificCriteriaQueryService.factory);

export default specificCriteriaQuery;