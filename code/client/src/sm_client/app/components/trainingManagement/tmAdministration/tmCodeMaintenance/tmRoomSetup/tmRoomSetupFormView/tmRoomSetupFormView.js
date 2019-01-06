// LINT_TAG A9D9C09A5DF5E6393596C1A4F227B69D8BB0F13F9AED724AF9179ABAA22E8BBE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmRoomSetupFormViewComponent from './tmRoomSetupFormView.component';
import tmRoomSetupFormViewService from './tmRoomSetupFormView.svc';

let tmRoomSetupFormView = angular.module('tmRoomSetupFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmroomsetup.tmroomsetupformview', {
                url: '/tmroomsetupformview',
                template: '<tmroomsetupformview></tmroomsetupformview>'
            });
    })
.directive('tmroomsetupformview', tmRoomSetupFormViewComponent)
.factory('tmRoomSetupFormViewService', tmRoomSetupFormViewService.factory);

export default tmRoomSetupFormView;