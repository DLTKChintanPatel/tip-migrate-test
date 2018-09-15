// LINT_TAG 8C166F8E261D8B7F9373A541297414D6761DCAA3847AB9B83ABD093890D7E80F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import dispositionCodeQueryComponent from './dispositionCodeQuery.component';
import dispositionCodeQueryService from './dispositionCodeQuery.svc';

let dispositionCodeQuery = angular.module('dispositionCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.dispositioncode.dispositioncodequery', {
                url: '/dispositioncodequery',
                template: '<dispositioncodequery></dispositioncodequery>'
            });
    })
.directive('dispositioncodequery', dispositionCodeQueryComponent)
.factory('dispositionCodeQueryService', dispositionCodeQueryService.factory);

export default dispositionCodeQuery;