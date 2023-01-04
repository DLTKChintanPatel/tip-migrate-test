// LINT_TAG 336111D84318EFCD01CC888A947F3CDE4115BD736161F30B6EC6DB2098C8CC72
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ipInspectIdentService from '../../../../ipInspect/ipInspectIdent/ipInspectIdent.svc';
import controller from '../../../../ipInspect/ipInspectIdent/ipInspectIdent.controller';
import template from '../../../../ipInspect/ipInspectIdent/ipInspectIdent.html-modified.js';

let ipInspectUiConfigIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipinspectidentuiconfigidentification = angular.module( 'ipinspectidentuiconfigidentification', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.iptypeparams.iptypeparamsuiconfig.ipinspectidentuiconfigidentification', {
                "url":      '/ipinspectidentuiconfigidentification',
                "template": '<ipinspectidentuiconfigidentification></ipinspectidentuiconfigidentification>'
            } );
    } )
    .directive( 'ipinspectidentuiconfigidentification', ipInspectUiConfigIdentificationComponent )
    .factory( 'ipInspectIdentService', ipInspectIdentService.factory );
export default ipinspectidentuiconfigidentification;