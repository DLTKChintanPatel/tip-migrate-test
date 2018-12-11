// LINT_TAG 1729025E7E808110DC93DB7A414F2497BFD0177CF33E45F76DBC1EB03D245C2C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caLetterComponent from './sessionVariables.component';
import caLetterService from './sessionVariables.svc';

let caLetter = angular.module('caLetter', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.sessionvariables', {
                url: '/sessionvariables',
                template: '<caletter></caletter>'
            });
    })
    .directive('caletter', caLetterComponent)
    .factory('caLetterService', caLetterService.factory);

export default caLetter;