// LINT_TAG 681F4C0479A84796CFBCBCDF77025B1109EBFB53E78D1431CD527AE277D6120D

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
import trainingManagementModule from '../../../common/moduleSetup/trainingManagementModule/trainingManagementModule';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
        trainingManagementModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.menuitemaccess.menuitemaccessdetails', {
                url: '/menuitemaccessdetails',
                abstract: false,
                template: '<menuitemaccessdetails></menuitemaccessdetails>'
            });
    })
    .directive('menuitemaccessdetails', menuItemAccessDetailsComponent)
    .factory('menuItemAccessDetailsService', menuItemAccessDetailsService.factory);

export default menuItemAccessDetails;
