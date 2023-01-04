// LINT_TAG B7FC9B2457E1A6ABA510FAA059B3D1229675844110A2923472D22D4A9B75601D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chIdentificationService from '../../../../../chIdentification/chIdentification.svc';
import controller from '../../../../../chIdentification/chIdentification.controller';
import template from '../../../../../chIdentification/chIdentification.html-modified.js';

let chTypeUiConfigIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let chTypeUiConfigIdentification = angular.module( 'chTypeUiConfigIdentification', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chtype.chtypeuiconfig.identification', {
                "url":      '/identification',
                "template": '<chtypeuiconfigidentification></chtypeuiconfigidentification>'
            } );
    } )
    .directive( 'chtypeuiconfigidentification', chTypeUiConfigIdentificationComponent )
    .factory( 'chIdentificationService', chIdentificationService.factory );

export default chTypeUiConfigIdentification;