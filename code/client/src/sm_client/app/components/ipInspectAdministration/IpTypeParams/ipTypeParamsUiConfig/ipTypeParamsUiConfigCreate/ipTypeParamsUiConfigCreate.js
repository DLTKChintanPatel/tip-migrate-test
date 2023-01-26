// LINT_TAG D622DA99B6894BE79A7C883A1A37BAB34653DF1A5A6E04459D2960AFC33677DE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ipInspectCreateUiService from '../../../../ipInspect/ipInspectCreateUi/ipInspectCreateUi.service';
import controller from '../../../../ipInspect/ipInspectCreateUi/ipInspectCreateUi.controller';
import template from '../../../../ipInspect/ipInspectCreateUi/ipInspectCreateUi.html-modified.js';

let ipInspectUiConfigCreateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipinspectcreateuiuiconfigcreate = angular.module( 'ipinspectcreateuiuiconfigcreate', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.iptypeparams.iptypeparamsuiconfig.ipinspectcreateuiuiconfigcreate', {
                "url":      '/ipinspectcreateuiuiconfigcreate',
                "template": '<ipinspectcreateuiuiconfigcreate></ipinspectcreateuiuiconfigcreate>'
            } );
    } )
    .directive( 'ipinspectcreateuiuiconfigcreate', ipInspectUiConfigCreateComponent )
    .factory( 'ipInspectCreateUiService', ipInspectCreateUiService.factory );
export default ipinspectcreateuiuiconfigcreate;
