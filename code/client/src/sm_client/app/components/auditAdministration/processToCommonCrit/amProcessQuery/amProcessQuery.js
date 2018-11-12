// LINT_TAG 8A8BE86A39A8B4398B6242580548B6EB2C61E4598CD1DE2C3CB82163AF439246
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
