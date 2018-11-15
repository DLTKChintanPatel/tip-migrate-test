// LINT_TAG 95F4D5EBD3F8FA66840BD1544D79C5FA5419CE6BF517A273D248C7E34B74D7AF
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

import template from './uiConfig.html!text';
import controller from '../caTypeState.controller';

let caTypeUiConfigComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

let catypeuiconfig = angular.module( 'catypeuiconfig', [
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
    .directive( 'catypeuiconfig', caTypeUiConfigComponent )
export default catypeuiconfig;