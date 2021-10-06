// LINT_TAG 352254D7D24E4102E716E8269BBB68008A6EFAF97F13DD4ABC7C2948A5C95B9A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigDmParentDocument from './dmTypeUiConfigDmParentDocument/dmTypeUiConfigDmParentDocument';
import template from './dmTypeUiConfig.html!text';
import controller from '../dmTypeState.controller';
import languageOptions from "../../../common/languageOptions/languageOptions";

let dmTypeUiConfigComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

let dmtypeuiconfig = angular.module( 'dmtypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigDmParentDocument.name,
    languageOptions.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypeuiconfig', {
                "abstract": true,
                "url":      '/dmtypeuiconfig',
                "template": '<dmtypeuiconfig></dmtypeuiconfig>'
            } );
    } )
    .directive( 'dmtypeuiconfig', dmTypeUiConfigComponent )
export default dmtypeuiconfig;