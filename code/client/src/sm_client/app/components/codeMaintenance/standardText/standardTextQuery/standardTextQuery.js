// LINT_TAG 8B76F47D11EE5B80A809F91EDF8BFFF9159622ED2CC8761451E17FAD3CDC87F8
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