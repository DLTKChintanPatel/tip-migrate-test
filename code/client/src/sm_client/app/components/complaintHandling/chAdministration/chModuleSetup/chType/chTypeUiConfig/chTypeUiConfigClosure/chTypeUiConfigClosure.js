// LINT_TAG 27746924731B1B43DFC7B37A4E7492944BA6277B2363924593DC78091B378D00
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chClosureService from '../../../../../chClosure/chClosure.svc';
import controller from '../../../../../chClosure/chClosure.controller';
import template from '../../../../../chClosure/chClosure.html-modified.js';

let chTypeUiConfigClosureComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let chTypeUiConfigClosure = angular.module( 'chTypeUiConfigClosure', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chtype.chtypeuiconfig.closure', {
                "url":      '/closure',
                "template": '<chtypeuiconfigclosure></chtypeuiconfigclosure>'
            } );
    } )
    .directive( 'chtypeuiconfigclosure', chTypeUiConfigClosureComponent )
    .factory( 'chClosureService', chClosureService.factory );

export default chTypeUiConfigClosure;