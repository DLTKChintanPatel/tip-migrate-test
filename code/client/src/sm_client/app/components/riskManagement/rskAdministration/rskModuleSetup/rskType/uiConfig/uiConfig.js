// LINT_TAG F512D2DFFF09E00C6048C3C7110C0EFF78DE477925AD354313AFD37B7AD52F55
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
//import uiConfigRskIdentification from './uiConfigRskIdentification/uiConfigRskIdentification';
//import uiConfigRskDiscrepancy from './uiConfigRskDiscrepancy/uiConfigRskDiscrepancy';
//import uiConfigRskCauseCorrectiveAction from './uiConfigRskCauseRiskManagement/uiConfigRskCauseCorrectiveAction';
//import uiConfigRskFollowup from './uiConfigRskFollowup/uiConfigRskFollowup';
//import uiConfigRskClosure from './uiConfigRskClosure/uiConfigRskClosure';

import template from './uiConfig.html!text';
import controller from '../rskTypeState.controller';

let rskTypeUiConfigComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

let rsktypeuiconfig = angular.module( 'rsktypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
   // uiConfigRskIdentification.name,
   // uiConfigRskDiscrepancy.name,
    //uiConfigRskCauseCorrectiveAction.name,
    //uiConfigRskFollowup.name,
    //uiConfigRskClosure.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rsktype.rsktypeuiconfig', {
                "abstract": true,
                "url":      '/rsktypeuiconfig',
                "template": '<rsktypeuiconfig></rsktypeuiconfig>'
            } );
    } )
    .directive( 'rsktypeuiconfig', rskTypeUiConfigComponent )
export default rsktypeuiconfig;