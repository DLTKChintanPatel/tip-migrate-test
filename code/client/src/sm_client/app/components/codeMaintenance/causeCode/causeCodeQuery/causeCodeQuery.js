// LINT_TAG 84918DF9DA3F3E623F3FFEE25381C8B8FE91B4B63304543534AFE46393FD79FD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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