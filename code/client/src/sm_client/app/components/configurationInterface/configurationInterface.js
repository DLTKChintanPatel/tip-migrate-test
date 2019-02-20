// LINT_TAG 65AB740A8BAEF6A5B3AF5D20DB269DD699FCE2FD1F1B8776CFD25412F4AEACB9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import configurationInterfaceComponent from './configurationInterface.component.js';
import configurationInterfaceDomain from './configurationInterface.domain';
import configurationInterfaceService from './configurationInterface.svc';
import 'angular-ui-sortable';
import log from './log/log';
import schedule from './schedule/schedule';
import maintainence from './maintainence/maintainence';

let configurationInterface = angular.module( 'app.configurationInterface', [
    'ui.router',
    'ui.bootstrap',  
    log.name , 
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