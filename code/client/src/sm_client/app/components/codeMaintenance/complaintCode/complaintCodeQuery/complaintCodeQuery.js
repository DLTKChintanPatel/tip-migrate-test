'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import complaintCodeQueryComponent from './complaintCodeQuery.component';
import complaintCodeQueryService from './complaintCodeQuery.svc';

let complaintCodeQuery = angular.module('complaintCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.complaintcode.complaintcodequery', {
                url: '/complaintcodequery',
                template: '<complaintcodequery></complaintcodequery>'
            });
    })
.directive('complaintcodequery', complaintCodeQueryComponent)
.factory('complaintCodeQueryService', complaintCodeQueryService.factory);

export default complaintCodeQuery;