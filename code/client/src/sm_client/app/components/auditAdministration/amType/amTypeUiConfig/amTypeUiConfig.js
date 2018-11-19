// LINT_TAG 983FCAECE4EDF102FC7D5C86B54AA2277BC852E2EB43DAE8DD6487D13AE7B42F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigAmIdentification from './amTypeUiConfigAmIdentification/amTypeUiConfigAmIdentification';
import uiConfigAmResult from './amTypeUiConfigAmResult/amTypeUiConfigAmResult';
import template from './amTypeUiConfig.html!text';
import controller from '../amTypeState.controller';

let amTypeUiConfigComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

let amtypeuiconfig = angular.module( 'amtypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigAmIdentification.name,
    uiConfigAmResult.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amtype.amtypeuiconfig', {
                "abstract": true,
                "url":      '/amtypeuiconfig',
                "template": '<amtypeuiconfig></amtypeuiconfig>'
            } );
    } )
    .directive( 'amtypeuiconfig', amTypeUiConfigComponent )
export default amtypeuiconfig;