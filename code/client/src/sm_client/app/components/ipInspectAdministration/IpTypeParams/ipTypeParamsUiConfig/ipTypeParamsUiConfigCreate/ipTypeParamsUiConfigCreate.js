// LINT_TAG A2A0B3DB1DFAD5C131CA3D636BE68A445090C82005F5BB8C35281749512E1264
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ipInspectCreateUiService from '../../../../ipInspect/ipInspectCreateUi/ipInspectCreateUi.svc';
import controller from '../../../../ipInspect/ipInspectCreateUi/ipInspectCreateUi.controller';
import template from '../../../../ipInspect/ipInspectCreateUi/ipInspectCreateUi.html!text';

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