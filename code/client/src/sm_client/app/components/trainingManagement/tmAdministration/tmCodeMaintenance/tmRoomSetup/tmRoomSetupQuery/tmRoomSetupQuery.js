// LINT_TAG 619EA342928E91A4FEA2A38FDA3FFBE55BBE9078DDF0E540703DC022C8CC9827
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmRoomSetupQueryComponent from './tmRoomSetupQuery.component';
import tmRoomSetupQueryService from './tmRoomSetupQuery.svc';

let tmRoomSetupQuery = angular.module('tmRoomSetupQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmroomsetup.tmroomsetupquery', {
                url: '/tmroomsetupquery',
                template: '<tmroomsetupquery></tmroomsetupquery>'
            });
    })
.directive('tmroomsetupquery', tmRoomSetupQueryComponent)
.factory('tmRoomSetupQueryService', tmRoomSetupQueryService.factory);

export default tmRoomSetupQuery;