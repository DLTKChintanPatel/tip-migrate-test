'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import specificCriteriaListComponent from './specificCriteriaList.component';
import specificCriteriaListService from './specificCriteriaList.svc';

let specificCriteriaList = angular.module('specificCriteriaList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.specificcriteria.specificcriterialist', {
                url: '/specificcriterialist',
                template: '<specificcriterialist></specificcriterialist>',
            });
    })
.directive('specificcriterialist', specificCriteriaListComponent)
.factory('specificCriteriaListService', specificCriteriaListService.factory);

export default specificCriteriaList;