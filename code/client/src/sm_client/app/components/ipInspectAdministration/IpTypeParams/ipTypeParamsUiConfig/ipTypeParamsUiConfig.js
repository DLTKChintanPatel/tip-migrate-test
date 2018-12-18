// LINT_TAG 405DB7188FDF1938187535481A3C0A7F3A2B49A535454A655CB1598A76AD7872
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ipTypeParamsUiConfigIdent from './ipTypeParamsUiConfigIdent/ipTypeParamsUiConfigIdent';
import template from './ipTypeParamsUiConfig.html!text';
import controller from '../ipTypeParamsState.controller';

let ipTypeParamsUiConfigComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let iptypeparamsuiconfig = angular.module( 'iptypeparamsuiconfig', [
    'ui.router',
    'ui.bootstrap',
    ipTypeParamsUiConfigIdent.name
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
    .directive( 'iptypeparamsuiconfig', ipTypeParamsUiConfigComponent )
export default iptypeparamsuiconfig;
