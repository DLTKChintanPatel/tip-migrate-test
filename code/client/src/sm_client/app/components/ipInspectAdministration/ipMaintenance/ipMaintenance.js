// LINT_TAG 13E105CFF363A40BBA2AFB4729BC6E7A1B7862DDEC5779BD14C48F862D6D8D31
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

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
