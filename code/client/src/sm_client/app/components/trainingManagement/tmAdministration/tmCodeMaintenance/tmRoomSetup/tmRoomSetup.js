// LINT_TAG 60DAF489F75D0E381B8F86A7DC4D8EF33E8ECEB9D4E300F65E8EC5F9C0B77399
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmRoomSetupComponent from './tmRoomSetup.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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