// LINT_TAG DE4C85EA51EE5A93EA461E0959E5FC0EA45A699B8AD2175FA1C8C0782C8A126E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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