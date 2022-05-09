// LINT_TAG 2D2685FF7EAAE1BA0E40B9FBB2EE0C77492788A865EF31E01CB7392DDE1047A1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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