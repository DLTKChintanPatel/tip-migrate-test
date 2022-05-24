// LINT_TAG B9C6D50765BCDBAA192382DED4D55A47CF2E485E23647090EE7425FA57E04873
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ipTypeParamsUiConfigIdent from './ipTypeParamsUiConfigIdent/ipTypeParamsUiConfigIdent';
import ipTypeParamsUiConfigCreate from './ipTypeParamsUiConfigCreate/ipTypeParamsUiConfigCreate';
import template from './ipTypeParamsUiConfig.html-modified.js';
import controller from '../ipTypeParamsState.controller';
import languageOptions from "../../../common/languageOptions/languageOptions";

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
    ipTypeParamsUiConfigCreate.name,
    languageOptions.name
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
