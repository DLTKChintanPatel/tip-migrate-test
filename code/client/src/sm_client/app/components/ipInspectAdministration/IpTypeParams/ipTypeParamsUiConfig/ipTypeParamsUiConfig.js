// LINT_TAG A7F344A4EB28E157E7820BA6C3AF8FF6FC8A0498A85E8935D2DEDAD7D15300C2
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
