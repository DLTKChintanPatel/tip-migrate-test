// LINT_TAG C736D4F0D0EE6F1769B4DF064EC9E1405BEC59BDCC51E1B10E03C8ACFD3DB082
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