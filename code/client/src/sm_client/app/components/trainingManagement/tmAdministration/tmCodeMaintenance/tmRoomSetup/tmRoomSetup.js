// LINT_TAG A0D4280672E3E8E87B7C58D61C0DDB1ABA7E4BDEAE39B080DB415B5515E31CDE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmRoomSetupComponent from './tmRoomSetup.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import tmRoomSetupService from './tmRoomSetup.svc';
import tmRoomSetupQuery from './tmRoomSetupQuery/tmRoomSetupQuery';
import tmRoomSetupList from './tmRoomSetupList/tmRoomSetupList';
import tmRoomSetupFormView from './tmRoomSetupFormView/tmRoomSetupFormView';
import tmRoomSetupDomain from './tmRoomSetup.domain';

import 'angular-ui-sortable';

let tmRoomSetup = angular.module('tmroomsetup', [
    'ui.router',
    'ui.bootstrap',
    tmRoomSetupQuery.name,
    tmRoomSetupList.name,
    tmRoomSetupFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmroomsetup', {
                abstract: false,
                url: '/tmroomsetup',
                params: {
                    accessType: null,
                },
                template: '<tmroomsetup></tmroomsetup>'
            });
    })
.directive('tmroomsetup', tmRoomSetupComponent)
.factory('tmroomsetupdomain', tmRoomSetupDomain.factory)
.factory('tmroomsetupservice', tmRoomSetupService.factory)
export default tmRoomSetup;