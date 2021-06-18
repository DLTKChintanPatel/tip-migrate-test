// LINT_TAG C2CA70A0BDC7F22D9CC50FFCEBE70188FBC4CAA58BEF015EEA86EDB83DAFAD9C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigFmeIdentification from './uiConfigFmeIdentification/uiConfigFmeIdentification';
import uiConfigFmeProcessing from './uiConfigFmeProcessing/uiConfigFmeProcessing';
import uiConfigFmeClosure from './uiConfigFmeClosure/uiConfigFmeClosure';

import template from './uiConfig.html!text';
import controller from '../fmeTypeState.controller';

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
    uiConfigFmeClosure.name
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