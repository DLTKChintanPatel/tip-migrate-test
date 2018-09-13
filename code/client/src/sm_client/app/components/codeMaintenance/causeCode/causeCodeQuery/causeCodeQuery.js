// LINT_TAG 3B76525526307C837F4BE32C0DAAFB4CEDD3D2CB25A69876C9269C8C04F1A8E8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import causeCodeQueryComponent from './causeCodeQuery.component';
import causeCodeQueryService from './causeCodeQuery.svc';

let causeCodeQuery = angular.module('causeCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.causecode.causecodequery', {
                url: '/causecodequery',
                template: '<causecodequery></causecodequery>'
            });
    })
.directive('causecodequery', causeCodeQueryComponent)
.factory('causeCodeQueryService', causeCodeQueryService.factory);

export default causeCodeQuery;