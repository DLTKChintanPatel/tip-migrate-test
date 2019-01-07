// LINT_TAG E75E71A94D20CB07C1652900D2DE770309FDCFCE5B054499D260FE22CCAC65F6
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