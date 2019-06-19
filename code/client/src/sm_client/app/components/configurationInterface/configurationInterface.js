// LINT_TAG F2AB46976BD6890F32B97447F51B50A2BD572D54C4445141B942B7D11940EBEE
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