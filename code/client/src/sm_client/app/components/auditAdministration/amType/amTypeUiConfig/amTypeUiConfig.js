// LINT_TAG 4020CE12AFA3EB5356F8AF4B95F765D4EA73C1FAADD1E6544A4D3DFAB2F20764
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigAmIdentification from './amTypeUiConfigAmIdentification/amTypeUiConfigAmIdentification';
import uiConfigAmResult from './amTypeUiConfigAmResult/amTypeUiConfigAmResult';
import template from './amTypeUiConfig.html-modified.js';
import controller from '../amTypeState.controller';
import languageOptions from "../../../common/languageOptions/languageOptions";

let amTypeUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let amtypeuiconfig = angular.module( 'amtypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigAmIdentification.name,
    uiConfigAmResult.name,
    languageOptions.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amtype.amtypeuiconfig', {
                "abstract": true,
                "url":      '/amtypeuiconfig',
                "template": '<amtypeuiconfig></amtypeuiconfig>'
            } );
    } )
    .directive( 'amtypeuiconfig', amTypeUiConfigComponent );
export default amtypeuiconfig;