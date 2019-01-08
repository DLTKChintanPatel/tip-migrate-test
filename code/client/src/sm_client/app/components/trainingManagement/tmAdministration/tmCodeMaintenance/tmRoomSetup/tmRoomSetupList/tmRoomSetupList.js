// LINT_TAG DA52DAB03CFA4D4AE18740BD091D584C0BC9415FE2856BA1FAC36481A6702F4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmRoomSetupListComponent from './tmRoomSetupList.component';
import tmRoomSetupListService from './tmRoomSetupList.svc';

let tmRoomSetupList = angular.module('tmRoomSetupList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmroomsetup.tmroomsetuplist', {
                url: '/tmroomsetuplist',
                template: '<tmroomsetuplist></tmroomsetuplist>'
            });
    })
.directive('tmroomsetuplist', tmRoomSetupListComponent)
.factory('tmRoomSetupListService', tmRoomSetupListService.factory);

export default tmRoomSetupList;