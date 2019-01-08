// LINT_TAG 63DB07C90523665357ACF5A155C9E3A6933639A96F5A40D30673930A7C881CA8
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