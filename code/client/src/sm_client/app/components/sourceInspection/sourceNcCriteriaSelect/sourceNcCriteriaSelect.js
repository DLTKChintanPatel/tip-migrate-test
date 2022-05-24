'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import sourceNcCriteriaSelectComponent from './sourceNcCriteriaSelect.component';
import sourceNcCriteriaSelectService from './sourceNcCriteriaSelect.svc';

let sourceNcCriteriaSelectModule = angular.module('sourceNcCriteriaSelect', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.sourceinspection.sourcenccriteriaselect', {
                url: '/sourcenccriteriaselect',
                params: { data: null },       
                template: '<sourcenccriteriaselect></sourcenccriteriaselect>'
            });
    })
.directive('sourcenccriteriaselect', sourceNcCriteriaSelectComponent)
.factory('sourceNcCriteriaSelectService', sourceNcCriteriaSelectService.factory);

export default sourceNcCriteriaSelectModule;
