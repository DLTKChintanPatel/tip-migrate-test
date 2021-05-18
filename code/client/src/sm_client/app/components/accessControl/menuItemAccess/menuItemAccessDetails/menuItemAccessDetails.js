// LINT_TAG CA8731E1747EE6DA7957A8D01D45D98EE809E603CCF14A6825B30300F0FA43B8

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import menuItemAccessDetailsComponent from './menuItemAccessDetails.component';
import menuItemAccessDetailsService from './menuItemAccessDetails.svc';
import accessControlModule from '../../../common/moduleSetup/accessControlModule/accessControlModule';
import nonConformanceModule from '../../../common/moduleSetup/nonConformanceModule/nonConformanceModule';
import receivingInspectionModule from '../../../common/moduleSetup/receivingInspectionModule/receivingInspectionModule';
import correctiveActionModule from '../../../common/moduleSetup/correctiveActionModule/correctiveActionModule';
import complaintHandlingModule from '../../../common/moduleSetup/complaintHandlingModule/complaintHandlingModule';
import auditManagementModule from '../../../common/moduleSetup/auditManagementModule/auditManagementModule';
import documentManagementModule from '../../../common/moduleSetup/documentManagementModule/documentManagementModule';
import supplierRatingModule from '../../../common/moduleSetup/supplierRatingModule/supplierRatingModule';
import trainingManagementModule from '../../../common/moduleSetup/trainingManagementModule/trainingManagementModule';
import serialNumberModule from '../../../common/moduleSetup/serialNumberModule/serialNumberModule';
import inProcessInspectionModule from '../../../common/moduleSetup/inProcessInspectionModule/inProcessInspectionModule';
import statisticalProcessControlModule from '../../../common/moduleSetup/statisticalProcessControlModule/statisticalProcessControlModule';
import gageAndToolModule from '../../../common/moduleSetup/gageAndToolModule/gageAndToolModule';
import shopFloorExecutionModule from '../../../common/moduleSetup/shopFloorExecutionModule/shopFloorExecutionModule';
import temperatureControlledInventoryModule from '../../../common/moduleSetup/temperatureControlledInventoryModule/temperatureControlledInventoryModule';
import masterDataModule from '../../../common/moduleSetup/masterDataModule/masterDataModule';
import advProductQualityModule from '../../../common/moduleSetup/advProductQualityModule/advProductQualityModule';
import riskManagementModule from '../../../common/moduleSetup/riskManagementModule/riskManagementModule';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import 'angular-ui-sortable';
// import Grid from '../../grid/grid';

let menuItemAccessDetails = angular.module('menuItemAccessDetails', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable',
    accessControlModule.name,
    nonConformanceModule.name,
    receivingInspectionModule.name,
    correctiveActionModule.name,
    complaintHandlingModule.name,
    auditManagementModule.name,
    documentManagementModule.name,
    supplierRatingModule.name,
    trainingManagementModule.name,
    serialNumberModule.name,
    inProcessInspectionModule.name,
    statisticalProcessControlModule.name,
    gageAndToolModule.name,
    shopFloorExecutionModule.name,
    temperatureControlledInventoryModule.name,
    masterDataModule.name,
    advProductQualityModule.name,
    riskManagementModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.menuitemaccess.menuitemaccessdetails', {
                "url":      '/menuitemaccessdetails',
                "abstract": false,
                "template": '<menuitemaccessdetails></menuitemaccessdetails>'
            });
    })
    .directive('menuitemaccessdetails', menuItemAccessDetailsComponent)
    .factory('menuItemAccessDetailsService', menuItemAccessDetailsService.factory);

export default menuItemAccessDetails;
