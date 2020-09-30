// LINT_TAG A58D48926AD40B2C31402287069575637E6AB083FEFAE934AD9887BFF1FF497F
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../../../../grid/grid';
import apqIdentificationService from '../../../../../apqIdentification/apqIdentification.svc';
import template from '../../../../../apqIdentification/apqIdentification.html!text';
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
    .directive('apqtypeuiconfigapqidentification', apqTypeUiConfigApqIdentificationComponent)
    .factory('apqIdentificationService', apqIdentificationService.factory);

export default apqTypeUiConfigApqIdentification;