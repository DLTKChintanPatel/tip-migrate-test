// LINT_TAG 4D8017FD2A1B9A1B41C18207AAE3289B0900755F1C5FB44D1B884E43033E6E10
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