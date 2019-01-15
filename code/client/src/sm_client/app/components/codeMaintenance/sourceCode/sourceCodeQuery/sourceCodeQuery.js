// LINT_TAG BAF7F07605A2F2DAF098DE3E7C14E21703C31BF7B3C38994DE34E837E88FB59A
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