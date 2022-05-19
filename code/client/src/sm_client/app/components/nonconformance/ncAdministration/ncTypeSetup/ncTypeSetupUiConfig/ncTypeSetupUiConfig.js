// LINT_TAG F5BAEBECED2B1CDD3F7ADD9FF4252B517DA141AEB968AB63CDA29F6B8B75FEBB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupUiConfigIdentification from './ncTypeSetupUiConfigIdentification/ncTypeSetupUiConfigIdentification';
import ncTypeSetupUiConfigDiscrepancy from './ncTypeSetupUiConfigDiscrepancy/ncTypeSetupUiConfigDiscrepancy';
import ncTypeSetupUiConfigCauseCorrectiveAction from './ncTypeSetupUiConfigCauseCorrectiveAction/ncTypeSetupUiConfigCauseCorrectiveAction';
import ncTypeSetupUiConfigDisposition from './ncTypeSetupUiConfigDisposition/ncTypeSetupUiConfigDisposition';
import ncTypeSetupUiConfigClosure from './ncTypeSetupUiConfigClosure/ncTypeSetupUiConfigClosure';
import languageOptions from "../../../../common/languageOptions/languageOptions";

import template from './ncTypeSetupUiConfig.html-modified.js';
import controller from '../ncTypeSetupState.controller';

let ncTypeSetupUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let nctypesetupuiconfig = angular.module( 'nctypesetupuiconfig', [
    'ui.router',
    'ui.bootstrap',
    ncTypeSetupUiConfigIdentification.name,
    ncTypeSetupUiConfigDiscrepancy.name,
    ncTypeSetupUiConfigCauseCorrectiveAction.name,
    ncTypeSetupUiConfigDisposition.name,
    ncTypeSetupUiConfigClosure.name,
    languageOptions.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupuiconfig', {
                "abstract": true,
                "url":      '/nctypesetup/nctypesetupuiconfig',
                "template": '<nctypesetupuiconfig></nctypesetupuiconfig>'
            } );
    } )
    .directive( 'nctypesetupuiconfig', ncTypeSetupUiConfigComponent );
export default nctypesetupuiconfig;