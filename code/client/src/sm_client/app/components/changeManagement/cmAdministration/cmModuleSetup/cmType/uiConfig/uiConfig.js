// LINT_TAG 9445B6331BA41041F733579A3A5A6307F5F7BA67D540BCC5D9B1F1E8B0E5CED8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigCmIdentification from './uiConfigCmIdentification/uiConfigCmIdentification';
import uiConfigCmProcessing from './uiConfigCmProcessing/uiConfigCmProcessing';
import template from './uiConfig.html!text';
import controller from '../cmTypeState.controller';

let cmTypeUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let cmtypeuiconfig = angular.module( 'cmtypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigCmIdentification.name,
    uiConfigCmProcessing.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cmtype.cmtypeuiconfig', {
                "abstract": true,
                "url":      '/cmtypeuiconfig',
                "template": '<cmtypeuiconfig></cmtypeuiconfig>'
            } );
    } )
    .directive( 'cmtypeuiconfig', cmTypeUiConfigComponent );
export default cmtypeuiconfig;