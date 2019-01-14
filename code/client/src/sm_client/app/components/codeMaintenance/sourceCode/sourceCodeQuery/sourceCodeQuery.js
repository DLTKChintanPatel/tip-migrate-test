// LINT_TAG 7B9B1F8AB13EFEFE3363A0031ADB90C04883BFEE781A36FA3DF5754E8A2B651B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sourceCodeQueryComponent from './sourceCodeQuery.component';
import sourceCodeQueryService from './sourceCodeQuery.svc';

let sourceCodeQuery = angular.module('sourceCodeQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sourcecode.sourcecodequery', {
                url: '/sourcecodequery',
                template: '<sourcecodequery></sourcecodequery>'
            });
    })
.directive('sourcecodequery', sourceCodeQueryComponent)
.factory('sourceCodeQueryService', sourceCodeQueryService.factory);

export default sourceCodeQuery;