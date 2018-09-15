// LINT_TAG 2FFFAEB3D9D4D6B81D4ECD4CBE1448BF26764A81C1FC5C47FDAC7FFCE2887A55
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