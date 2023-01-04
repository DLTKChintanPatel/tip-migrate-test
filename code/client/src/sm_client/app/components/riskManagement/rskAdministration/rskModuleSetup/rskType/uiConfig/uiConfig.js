// LINT_TAG 49A6460C78C0AAEA1D0915251221849AAED5DF5C84087EA1CBBF783621D7807B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigRskIdentification from './uiConfigRskIdentification/uiConfigRskIdentification';
import uiConfigRskProcessing from './uiConfigRskProcessing/uiConfigRskProcessing';
import uiConfigRskClosure from './uiConfigRskClosure/uiConfigRskClosure';

import template from './uiConfig.html-modified.js';
import controller from '../rskTypeState.controller';
import languageOptions from "../../../../../common/languageOptions/languageOptions";

let rskTypeUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let rsktypeuiconfig = angular.module( 'rsktypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigRskIdentification.name,
    uiConfigRskProcessing.name,
    uiConfigRskClosure.name,
    languageOptions.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rsktype.rsktypeuiconfig', {
                "abstract": true,
                "url":      '/rsktypeuiconfig',
                "template": '<rsktypeuiconfig></rsktypeuiconfig>'
            } );
    } )
    .directive( 'rsktypeuiconfig', rskTypeUiConfigComponent );
export default rsktypeuiconfig;