// LINT_TAG CDCB79450D6A5AC779604050FC42E0BF5850D1CD4849E1DA5C45758F63FF21E8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigApqIdentification from './uiConfigApqIdentification/uiConfigApqIdentification';
import uiConfigApqProcessing from './uiConfigApqProcessing/uiConfigApqProcessing';
import uiConfigApqClosure from './uiConfigApqClosure/uiConfigApqClosure';

import template from './uiConfig.html-modified.js';
import controller from '../apqTypeState.controller';
import languageOptions from "../../../../../common/languageOptions/languageOptions";

let apqTypeUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let apqtypeuiconfig = angular.module( 'apqtypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigApqIdentification.name,
    uiConfigApqProcessing.name,
    uiConfigApqClosure.name,
    languageOptions.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.apqtype.apqtypeuiconfig', {
                "abstract": true,
                "url":      '/apqtypeuiconfig',
                "template": '<apqtypeuiconfig></apqtypeuiconfig>'
            } );
    } )
    .directive( 'apqtypeuiconfig', apqTypeUiConfigComponent );
export default apqtypeuiconfig;