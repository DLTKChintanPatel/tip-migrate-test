// LINT_TAG F31230FEE9419C1295C8C05A0C9CEB5D55F21216FD75E554759AFA81BABB6220
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chLetterTypeGeneralComponent from './chLetterTypeGeneral.component';
import chLetterTypeGeneralService from './chLetterTypeGeneral.svc';

let chLetterTypeGeneral = angular.module('chLetterTypeGeneral', [
	'ui.router','dx','ngSanitize','app.common',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chlettertype.chlettertypegeneral', {
                url: '/chlettertypegeneral',
                template: '<chlettertypegeneral></chlettertypegeneral>'
            });
    })
.directive('chlettertypegeneral', chLetterTypeGeneralComponent)
.factory('chLetterTypeGeneralService', chLetterTypeGeneralService.factory);

export default chLetterTypeGeneral;