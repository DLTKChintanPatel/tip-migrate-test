// LINT_TAG 95F4E811EA7C13F61BF58D0EEA3E9C4AFBDD1A72B423550999E60AF434128FAF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigDmParentDocument from './dmTypeUiConfigDmParentDocument/dmTypeUiConfigDmParentDocument';
import template from './dmTypeUiConfig.html-modified.js';
import controller from '../dmTypeState.controller';
import languageOptions from "../../../common/languageOptions/languageOptions";

let dmTypeUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let dmtypeuiconfig = angular.module( 'dmtypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigDmParentDocument.name,
    languageOptions.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypeuiconfig', {
                "abstract": true,
                "url":      '/dmtypeuiconfig',
                "template": '<dmtypeuiconfig></dmtypeuiconfig>'
            } );
    } )
    .directive( 'dmtypeuiconfig', dmTypeUiConfigComponent );
export default dmtypeuiconfig;