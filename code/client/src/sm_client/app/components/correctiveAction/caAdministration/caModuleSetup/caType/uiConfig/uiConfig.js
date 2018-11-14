// LINT_TAG 6F68DB1A11B211FEDE017221848FFCD0198D6265ACBDE593B174D6E8CAFF8675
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

import template from './uUiConfig.html!text';
import controller from '../caTypeState.controller';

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
    uiConfigCaIdentification.name,
    uiConfigCaDiscrepancy.name,
    uiConfigCaCauseCorrectiveAction.name,
    uiConfigCaFollowup.name,
    uiConfigCaClosure.name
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
    .directive( 'nctypesetupuiconfig', ncTypeSetupUiConfigComponent )
export default nctypesetupuiconfig;