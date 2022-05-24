// LINT_TAG FB2F0A336F74025F47B85085CADAD0CA2A0CDF01AB2D54C860978A9BBB6C0C02
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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