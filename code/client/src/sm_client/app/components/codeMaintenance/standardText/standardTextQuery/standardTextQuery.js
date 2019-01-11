// LINT_TAG 89DF5D613AD580D526BF7A36F1C0C576141455BE421E496D1835CBDF54CF797D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import standardTextQueryComponent from './standardTextQuery.component';
import standardTextQueryService from './standardTextQuery.svc';

let standardTextQuery = angular.module('standardTextQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standardtext.standardtextquery', {
                url: '/standardtextquery',
                template: '<standardtextquery></standardtextquery>'
            });
    })
.directive('standardtextquery', standardTextQueryComponent)
.factory('standardTextQueryService', standardTextQueryService.factory);

export default standardTextQuery;