// LINT_TAG 715E30E2F10B547311C6427477EC59C1BEA8FA17D2646F62DF9C91274107B6F3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigCaIdentification from './uiConfigCaIdentification/uiConfigCaIdentification';
import uiConfigCaDiscrepancy from './uiConfigCaDiscrepancy/uiConfigCaDiscrepancy';
import uiConfigCaCauseCorrectiveAction from './uiConfigCaCauseCorrectiveAction/uiConfigCaCauseCorrectiveAction';
import uiConfigCaFollowup from './uiConfigCaFollowup/uiConfigCaFollowup';
import uiConfigCaClosure from './uiConfigCaClosure/uiConfigCaClosure';

import template from './uiConfig.html-modified.js';
import controller from '../caTypeState.controller';
import languageOptions from "../../../../../common/languageOptions/languageOptions";

let caTypeUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let catypeuiconfig = angular.module( 'catypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigCaIdentification.name,
    uiConfigCaDiscrepancy.name,
    uiConfigCaCauseCorrectiveAction.name,
    uiConfigCaFollowup.name,
    uiConfigCaClosure.name,
    languageOptions.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.catype.catypeuiconfig', {
                "abstract": true,
                "url":      '/catypeuiconfig',
                "template": '<catypeuiconfig></catypeuiconfig>'
            } );
    } )
    .directive( 'catypeuiconfig', caTypeUiConfigComponent );
export default catypeuiconfig;