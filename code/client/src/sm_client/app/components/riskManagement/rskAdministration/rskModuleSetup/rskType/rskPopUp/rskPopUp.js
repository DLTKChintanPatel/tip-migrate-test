// LINT_TAG C1B1DA1DFD6FFADA559137E994D50A48FAEBDF1AEE3A288CEC9CE424378D375B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskPopUpComponent from './rskPopUp.component';
import rskPopUpService from './rskPopUp.svc';

let rskPopUp = angular.module('rskPopUp', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rskpopup', {
                "url":      '/rskpopup',
                "template": '<rskpopup></rskpopup>'
            });
    })
    .directive('rskpopup', rskPopUpComponent)
    .factory('rskPopUpService', rskPopUpService.factory);

export default rskPopUp;