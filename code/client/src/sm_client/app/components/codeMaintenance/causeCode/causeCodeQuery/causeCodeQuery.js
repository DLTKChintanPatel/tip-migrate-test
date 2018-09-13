// LINT_TAG 5A2B8B007A5CE0C787C1C46064A9D6044EEBBDECD71818A936A63015E2E5764D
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