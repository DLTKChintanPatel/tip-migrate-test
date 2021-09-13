// LINT_TAG 8126B1DC4390A6748C45AF747105C9DAB09D365D88533FBA84E5171EC6B58DE4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigCmIdentification from './uiConfigCmIdentification/uiConfigCmIdentification';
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