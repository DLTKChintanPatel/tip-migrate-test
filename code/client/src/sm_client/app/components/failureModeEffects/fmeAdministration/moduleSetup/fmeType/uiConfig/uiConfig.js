// LINT_TAG AF8E4E2FE2B0B53B85A4FF9319C0318E186274CD7D7026A7BC12634E0768B9E1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigFmeIdentification from './uiConfigFmeIdentification/uiConfigFmeIdentification';
import uiConfigFmeProcessing from './uiConfigFmeProcessing/uiConfigFmeProcessing';
import uiConfigFmeClosure from './uiConfigFmeClosure/uiConfigFmeClosure';

import template from './uiConfig.html-modified.js';
import controller from '../fmeTypeState.controller';
import languageOptions from "../../../../../common/languageOptions/languageOptions";

let fmeTypeUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let fmetypeuiconfig = angular.module( 'fmetypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigFmeIdentification.name,
    uiConfigFmeProcessing.name,
    uiConfigFmeClosure.name,
    languageOptions.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmetype.fmetypeuiconfig', {
                "abstract": true,
                "url":      '/fmetypeuiconfig',
                "template": '<fmetypeuiconfig></fmetypeuiconfig>'
            } );
    } )
    .directive( 'fmetypeuiconfig', fmeTypeUiConfigComponent );
export default fmetypeuiconfig;