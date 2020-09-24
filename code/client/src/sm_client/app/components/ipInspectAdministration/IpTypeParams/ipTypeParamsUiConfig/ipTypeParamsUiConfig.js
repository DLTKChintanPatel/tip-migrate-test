// LINT_TAG 9AA8D420B52ADCBF044D5A8453899B9E890A059BA0FF03174CF5104F54FBA025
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
