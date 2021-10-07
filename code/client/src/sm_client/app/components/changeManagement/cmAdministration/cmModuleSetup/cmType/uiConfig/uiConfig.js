// LINT_TAG 707AA043A4FF6F0558901967AAF1A00B623EC4774B34301E6A9063ED1E2996A0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigCmIdentification from './uiConfigCmIdentification/uiConfigCmIdentification';
import uiConfigCmProcessing from './uiConfigCmProcessing/uiConfigCmProcessing';
import uiConfigCmClosure from './uiConfigCmClosure/uiConfigCmClosure';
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
    uiConfigCmClosure.name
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