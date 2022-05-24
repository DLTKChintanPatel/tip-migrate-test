// LINT_TAG 8B5FDEC0D3FAEF429EEF62B2F38062A2D26A473AD33A6737E8CAC1ED50E76BDD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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