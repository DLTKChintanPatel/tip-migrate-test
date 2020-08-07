// LINT_TAG 45000CADF216B066B41DF3AA38FDA8BA5DD1F75495B0963F5D4B904B50331B74
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from './../../../../grid/grid';
import tmSetupValidationComponent from './tmSetupValidation.component';
import tmSetupValidationService from './tmSetupValidation.svc';

let tmSetupValidation = angular.module('tmSetupValidation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmsetup.tmsetupvalidation', {
                "url":      '/tmsetupvalidation',
                "template": '<tmsetupvalidation></tmsetupvalidation>'
            });
    })
    .directive('tmsetupvalidation', tmSetupValidationComponent)
    .factory('tmSetupValidationService', tmSetupValidationService.factory);

export default tmSetupValidation;