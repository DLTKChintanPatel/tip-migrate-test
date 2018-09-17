// LINT_TAG E9D9F0E4140BF3F0C8292965143560000080CCE3B27BA82B475D343246E3E6FB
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