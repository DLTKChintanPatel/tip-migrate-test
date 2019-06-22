// LINT_TAG 4DFEF4ED844FA682AC064DB5D2616DAC621B65A42B53BD1F028809421AEC2EBB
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