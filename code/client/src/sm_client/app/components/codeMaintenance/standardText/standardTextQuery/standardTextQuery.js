// LINT_TAG EE8EAE9494F8255D9F40B512C837885E00C4AD652B4B25B4B598C55BD1760AFA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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