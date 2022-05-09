// LINT_TAG C1B1DA1DFD6FFADA559137E994D50A48FAEBDF1AEE3A288CEC9CE424378D375B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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