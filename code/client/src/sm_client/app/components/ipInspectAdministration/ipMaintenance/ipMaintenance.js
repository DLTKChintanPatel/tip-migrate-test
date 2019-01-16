// LINT_TAG F2E5E03B1C4B4DF83309BE33622F3FD4BCE3D77EB09B60D7A35D223448A79D2C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import ipMaintenanceComponent from './ipMaintenance.component';

import ipMaintenanceList from './ipMaintenanceList/ipMaintenanceList';
import ipMaintenanceIdent from './ipMaintenanceIdent/ipMaintenanceIdent';
import ipMaintenanceSerial from './ipMaintenanceSerial/ipMaintenanceSerial';


import ipMaintenanceDomain from './ipMaintenance.domain';
import ipMaintenanceService from './ipMaintenance.svc';

let ipMaintenanceModule = angular.module( 'app.ipmaintenance', [
    'ui.router', 'ui.bootstrap',
    ipMaintenanceList.name,
    ipMaintenanceIdent.name,
    ipMaintenanceSerial.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.ipmaintenance', {
                "abstract": true,
                "url":      '/ipmaintenance',
                "template": '<ipmaintenance></ipmaintenance>'
            } );
    } )
    .directive( 'ipmaintenance', ipMaintenanceComponent )
    .factory( 'ipmaintenancedomain', ipMaintenanceDomain.factory )
    .factory( 'ipmaintenanceservice', ipMaintenanceService.factory );

export default ipMaintenanceModule;
