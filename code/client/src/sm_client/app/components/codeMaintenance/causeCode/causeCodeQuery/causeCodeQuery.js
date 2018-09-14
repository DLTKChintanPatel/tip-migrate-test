// LINT_TAG 26674541B3AB566F8ADBA0B5C81C0092492C38BCDEB55F19400C0D9E31A18C04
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