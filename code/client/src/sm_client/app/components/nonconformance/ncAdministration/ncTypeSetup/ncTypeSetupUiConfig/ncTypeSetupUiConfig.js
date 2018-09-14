// LINT_TAG C2005533C90DB0EF9C361AE3CEEC0FF4FF0EBA88BAA94506C725BE082FFB0E8A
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