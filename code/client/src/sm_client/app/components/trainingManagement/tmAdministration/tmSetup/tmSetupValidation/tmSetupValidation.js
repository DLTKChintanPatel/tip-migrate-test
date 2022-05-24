// LINT_TAG 4D658E6E3F113DB92C5B4A669709E082B23386A466C908D08FFC82D0DB864BBE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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