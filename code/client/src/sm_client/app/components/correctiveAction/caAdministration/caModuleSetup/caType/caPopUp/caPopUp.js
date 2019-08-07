// LINT_TAG 150C3DD903A30DE98BE619896BCCE1B910B6DF6E2A630620905419EFD25BA71A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caPopUpComponent from './caPopUp.component';
import caPopUpService from './caPopUp.svc';

let caPopUp = angular.module('caPopUp', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.capopup', {
                "url":      '/capopup',
                "template": '<capopup></capopup>'
            });
    })
    .directive('capopup', caPopUpComponent)
    .factory('caPopUpService', caPopUpService.factory);

export default caPopUp;