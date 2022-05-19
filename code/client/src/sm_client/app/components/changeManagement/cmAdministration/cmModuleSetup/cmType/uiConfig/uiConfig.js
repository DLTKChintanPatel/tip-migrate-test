// LINT_TAG A8768938460C4DD182C9E8B7EC36EBAE353131957C8D52EECC355EFA500518A7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigCmIdentification from './uiConfigCmIdentification/uiConfigCmIdentification';
import uiConfigCmProcessing from './uiConfigCmProcessing/uiConfigCmProcessing';
import uiConfigCmClosure from './uiConfigCmClosure/uiConfigCmClosure';
import template from './uiConfig.html-modified.js';
import controller from './uiConfig.controller';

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
