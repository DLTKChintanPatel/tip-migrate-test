// LINT_TAG 92CF3D9D020AF386B863201BB6490F0C3DDF93870183615846E0853B91674CAD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigDmParentDocument from './dmTypeUiConfigDmParentDocument/dmTypeUiConfigDmParentDocument';
import template from './dmTypeUiConfig.html!text';
import controller from '../dmTypeState.controller';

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