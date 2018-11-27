// LINT_TAG 1B4C8A3E9BB71FA6E36172FD51653534B5E482BA28692DA0B3E6A4F05D088560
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