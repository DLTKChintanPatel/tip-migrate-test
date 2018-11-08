// LINT_TAG 5F37019A19D37D29BD4C9F98FD2D3382C46417231BE20B48B9C3E99CC0666D90
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amProcessQueryComponent from './amProcessQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amProcessQueryService from './amProcessQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let amprocessquery = angular.module('amprocessquery', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amprocesstocommonrelation.amprocessquery', {
                url: '/amprocessquery',
                template: '<amprocessquery></amprocessquery>'
            });
    })
.directive('amprocessquery', amProcessQueryComponent)
.factory('amProcessQueryService', amProcessQueryService.factory);

export default amprocessquery;
