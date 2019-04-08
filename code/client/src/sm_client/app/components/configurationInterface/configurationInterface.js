// LINT_TAG 8F2C1BE9F4C9126D59E98A46F903A17B734DB30965BAA1FDB8C0B61B354678BE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import configurationInterfaceComponent from './configurationInterface.component.js';
import configurationInterfaceDomain from './configurationInterface.domain';
import configurationInterfaceService from './configurationInterface.svc';
import 'angular-ui-sortable';
import agentlog from './agentLog/agentLog';
import options from './options/options';
import schedule from './schedule/schedule';
import maintainence from './maintainence/maintainence';

let configurationInterface = angular.module( 'app.configurationInterface', [
    'ui.router',
    'ui.bootstrap',  
    agentlog.name,
    options.name, 
    schedule.name, 
    maintainence.name, 
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.configurationinterface', {
                "abstract": true,
                "url":      '/configurationinterface',
                params: {
                    listData: null,
                    agentData: null
                },
                "template": '<configurationinterface></configurationinterface>'
            } );
    } )
    .directive( 'configurationinterface', configurationInterfaceComponent )
    .factory( 'configurationInterfacedomain', configurationInterfaceDomain.factory )
    .factory( 'configurationInterfaceservice', configurationInterfaceService.factory );
export default configurationInterface;