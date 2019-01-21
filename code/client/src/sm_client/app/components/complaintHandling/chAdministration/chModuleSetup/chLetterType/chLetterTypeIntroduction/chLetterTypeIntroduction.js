// LINT_TAG C6554927518D4A4A0266D071083E9A6A1D28578D7D9001AE4754A2BBEE7D1AFD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chLetterTypeIntroductionComponent from './chLetterTypeIntroduction.component';
import chLetterTypeIntroductionService from './chLetterTypeIntroduction.svc';

let chLetterTypeIntroduction = angular.module('chLetterTypeIntroduction', [
	'ui.router','dx','ngSanitize','app.common',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chlettertype.chlettertypeintroduction', {
                url: '/chlettertypeintroduction',
                template: '<chlettertypeintroduction></chlettertypeintroduction>'
            });
    })
.directive('chlettertypeintroduction', chLetterTypeIntroductionComponent)
.factory('chLetterTypeIntroductionService', chLetterTypeIntroductionService.factory);

export default chLetterTypeIntroduction;