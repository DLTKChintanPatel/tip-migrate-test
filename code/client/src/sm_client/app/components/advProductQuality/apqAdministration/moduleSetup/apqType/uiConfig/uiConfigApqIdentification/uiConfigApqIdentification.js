// LINT_TAG DAD0108D260D0C179B0D6167562EFFB075A36F5C2E3A029E2B887359033DC0E8
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../../../grid/grid';
// import apqIdentificationService from '../../../../../apqIdentification/apqIdentification.svc';
import template from '../../../../../apqIdentification/apqIdentification.html-modified.js';
import controller from '../../../../../apqIdentification/apqIdentification.controller';

let apqTypeUiConfigApqIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let apqTypeUiConfigApqIdentification = angular.module('apqTypeUiConfigApqIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.apqtype.apqtypeuiconfig.apqidentification', {
                "url":      '/apqidentification',
                "template": '<apqidentification></apqidentification>'
            });
    })
    .directive('apqtypeuiconfigapqidentification', apqTypeUiConfigApqIdentificationComponent);
    // .factory('apqIdentificationService', apqIdentificationService.factory);

export default apqTypeUiConfigApqIdentification;