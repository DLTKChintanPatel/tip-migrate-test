// LINT_TAG DB8AB03F714F755EC3ECA5A4DB29E6761BE11146A4BC291495141758CF52B7D1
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