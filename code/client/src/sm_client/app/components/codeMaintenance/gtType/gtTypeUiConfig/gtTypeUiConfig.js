// LINT_TAG A721A9F60BB1ED062471260AC29BE06489E89FFF12AFA9B6B7A257C7E7B93164
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigGtMasterIdentification from './gtTypeUiConfigGtMasterIdentification/gtTypeUiConfigGtMasterIdentification';
import uiConfigGtMasterCalibration from './gtTypeUiConfigGtMasterCalibration/gtTypeUiConfigGtMasterCalibration';
import uiConfigGtMasterPropertyRecord from './gtTypeUiConfigGtMasterPropertyRecord/gtTypeUiConfigGtMasterPropertyRecord';
import uiConfigGtMasterToolStatus from './gtTypeUiConfigGtMasterMasterToolStatus/gtTypeUiConfigGtMasterMasterToolStatus';
import template from './gtTypeUiConfig.html-modified.js';
import controller from '../gtTypeState.controller';
import languageOptions from "../../../common/languageOptions/languageOptions";

let gtTypeUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let gttypeuiconfig = angular.module( 'gttypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigGtMasterIdentification.name,
    uiConfigGtMasterCalibration.name,
    uiConfigGtMasterPropertyRecord.name,
    uiConfigGtMasterToolStatus.name,
    languageOptions.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gttype.gttypeuiconfig', {
                "abstract": true,
                "url":      '/gttypeuiconfig',
                "template": '<gttypeuiconfig></gttypeuiconfig>'
            } );
    } )
    .directive( 'gttypeuiconfig', gtTypeUiConfigComponent );
export default gttypeuiconfig;