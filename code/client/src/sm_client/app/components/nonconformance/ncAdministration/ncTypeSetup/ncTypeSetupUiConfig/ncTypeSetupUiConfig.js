// LINT_TAG 5666EAE04237B2F9895136D7A9CA22F996771FDCB27889FE98C038E29FCEFB8D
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

import template from './ncTypeSetupUiConfig.html!text';
import controller from '../ncTypeSetupState.controller';

let ncTypeSetupUiConfigComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

let nctypesetupuiconfig = angular.module( 'nctypesetupuiconfig', [
    'ui.router',
    'ui.bootstrap',
    ncTypeSetupUiConfigIdentification.name,
    ncTypeSetupUiConfigDiscrepancy.name,
    ncTypeSetupUiConfigCauseCorrectiveAction.name,
    ncTypeSetupUiConfigDisposition.name,
    ncTypeSetupUiConfigClosure.name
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
    .directive( 'nctypesetupuiconfig', ncTypeSetupUiConfigComponent )
export default nctypesetupuiconfig;