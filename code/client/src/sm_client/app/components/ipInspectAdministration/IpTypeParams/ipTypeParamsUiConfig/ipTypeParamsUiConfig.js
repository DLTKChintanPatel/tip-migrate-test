// LINT_TAG 634D83CA2B630DF95578424FBF181BE07B1AD868DD295D0AEF0B9B90DD8C9FF1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ipTypeParamsUiConfigIdent from './ipTypeParamsUiConfigIdent/ipTypeParamsUiConfigIdent';
import ipTypeParamsUiConfigCreate from './ipTypeParamsUiConfigCreate/ipTypeParamsUiConfigCreate';
import template from './ipTypeParamsUiConfig.html!text';
import controller from '../ipTypeParamsState.controller';

let ipTypeParamsUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let iptypeparamsuiconfig = angular.module( 'iptypeparamsuiconfig', [
    'ui.router',
    'ui.bootstrap',
    ipTypeParamsUiConfigIdent.name,
    ipTypeParamsUiConfigCreate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.iptypeparams.iptypeparamsuiconfig', {
                "abstract": true,
                "url":      '/iptypeparamsuiconfig',
                "template": '<iptypeparamsuiconfig></iptypeparamsuiconfig>'
            } );
    } )
    .directive( 'iptypeparamsuiconfig', ipTypeParamsUiConfigComponent );
export default iptypeparamsuiconfig;
