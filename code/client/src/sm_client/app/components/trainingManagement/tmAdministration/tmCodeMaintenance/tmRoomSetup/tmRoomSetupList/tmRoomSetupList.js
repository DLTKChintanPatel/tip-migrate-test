// LINT_TAG DBBC33C309FEB78338FC5CCA8A832B584DE165BE06EC684E821749A548C24DD7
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