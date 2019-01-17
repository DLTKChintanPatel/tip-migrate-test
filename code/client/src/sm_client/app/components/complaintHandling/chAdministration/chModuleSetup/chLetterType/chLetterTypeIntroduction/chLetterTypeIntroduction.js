// LINT_TAG 2E54E8EB603CAC5F588B9A6C067685BE78C9982FF9EF96CA01CC13766BF8D69E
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