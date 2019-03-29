'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigGtMasterIdentification from './gtTypeUiConfigGtMasterIdentification/gtTypeUiConfigGtMasterIdentification';
import uiConfigGtMasterCalibration from './gtTypeUiConfigGtMasterCalibration/gtTypeUiConfigGtMasterCalibration';
import uiConfigGtMasterPropertyRecord from './gtTypeUiConfigGtMasterPropertyRecord/gtTypeUiConfigGtMasterPropertyRecord';
import uiConfigGtMasterToolStatus from './gtTypeUiConfigGtMasterMasterToolStatus/gtTypeUiConfigGtMasterMasterToolStatus';
import template from './gtTypeUiConfig.html!text';
import controller from '../gtTypeState.controller';

let gtTypeUiConfigComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

let gttypeuiconfig = angular.module( 'gttypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigGtMasterIdentification.name,
    uiConfigGtMasterCalibration.name,
    uiConfigGtMasterPropertyRecord.name,
    uiConfigGtMasterToolStatus.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gttype.gttypeuiconfig', {
                "abstract": true,
                "url":      '/gttypeuiconfig',
                "template": '<gttypeuiconfig></gttypeuiconfig>'
            } );
    } )
    .directive( 'gttypeuiconfig', gtTypeUiConfigComponent )
export default gttypeuiconfig;