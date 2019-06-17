// LINT_TAG 8D8271947CB0601C0687B0ACC3ED6BE25FBE3211BC3E1C6806A0EA5A43F21450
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
import hostMapping from './hostMapping/hostMapping';
import overwriteSettings from './overwriteSettings/overwriteSettings';
import messageDialogBox from '../messageDialogBox/messageDialogBox';

let configurationInterface = angular.module( 'app.configurationInterface', [
    'ui.router',
    'ui.bootstrap',
    agentlog.name,
    options.name,
    schedule.name,
    maintainence.name,
    hostMapping.name,
    overwriteSettings.name,
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.configurationinterface', {
                "abstract": true,
                "url":      '/configurationinterface',
                "params":   {
                    "listData":        null,
                    "agentData":       null,
                    "currentBuRecord": null
                },
                "template": '<configurationinterface></configurationinterface>'
            } );
    } )
    .directive( 'configurationinterface', configurationInterfaceComponent )
    .factory( 'configurationInterfacedomain', configurationInterfaceDomain.factory )
    .factory( 'configurationInterfaceservice', configurationInterfaceService.factory );
export default configurationInterface;