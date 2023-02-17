// LINT_TAG 564582B7AD0E6E0142F6409570E67C59877A1383F9A0DF3E6E195A9BD9C6E2A6
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import itemMasterUiConfigQuery from './itemMasterUiConfigQuery/itemMasterUiConfigQuery';
import itemMasterUiConfigPartNumber from './itemMasterUiConfigPartNumber/itemMasterUiConfigPartNumber';
import itemMasterUiConfigDomain from './itemMasterUiConfig.domain';
// import itemMasterUiConfigService from './itemMasterUiConfig.svc';

import template from './itemMasterUiConfig.html-modified.js';
import controller from './itemMasterUiConfigState.controller';

let itemMasterUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let itemmasteruiconfig = angular.module( 'itemmasteruiconfig', [
    'ui.router',
    'ui.bootstrap',
    // itemMasterUiConfigQuery.name,
    // itemMasterUiConfigPartNumber.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.itemmasteruiconfig', {
                "abstract": true,
                "url":      '/accesscontrol/acsecuritygroup/itemmasteruiconfig',
                "template": '<itemmasteruiconfig></itemmasteruiconfig>'
            } );
    } )
    .directive( 'itemmasteruiconfig', itemMasterUiConfigComponent )
    .factory( 'itemmasteruiconfigdomain', itemMasterUiConfigDomain.factory );
    // .factory( 'itemmasteruiconfigservice', itemMasterUiConfigService.factory );
export default itemmasteruiconfig;
