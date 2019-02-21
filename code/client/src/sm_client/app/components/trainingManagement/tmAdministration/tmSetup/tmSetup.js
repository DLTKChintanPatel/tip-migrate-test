'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmSetupComponent from './tmSetup.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import tmSetupService from './tmSetup.svc';
import tmSetupList from './tmSetupList/tmSetupList';
import tmSetupValidation from './tmSetupValidation/tmSetupValidation';
import tmSetupEscalation from './tmSetupEscalation/tmSetupEscalation';
import tmSetupComments from './tmSetupComments/tmSetupComments';
import tmSetupDomain from './tmSetup.domain';

import 'angular-ui-sortable';

let tmSetup = angular.module('tmsetup', [
    'ui.router',
    'ui.bootstrap',
    tmSetupList.name,
    tmSetupValidation.name,
    tmSetupEscalation.name,
    tmSetupComments.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmsetup', {
                abstract: false,
                url: '/tmsetup',
                params: {
                    accessType: null,
                    module: null
                },
                template: '<tmsetup></tmsetup>'
            });
    })
.directive('tmsetup', tmSetupComponent)
.factory('tmsetupdomain', tmSetupDomain.factory)
.factory('tmsetupservice', tmSetupService.factory)
export default tmSetup;