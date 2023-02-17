// LINT_TAG DD5578EED6DF75723B06EC1179A6D0B25D7EFB88A998CDFBA248223646D799CE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riMaintenanceTraceableCodesComponent from './riMaintenanceTraceableCodes.component';
import riMaintenanceTraceableCodesService from './riMaintenanceTraceableCodes.svc';
import manufacturerFindForm from '../../common/manufacturerFindForm/manufacturerFindForm';
import tipqauicomponent from '../../common/tipqaui/tipqaUi';
import riMaintenanceSerialNumber from '../riMaintenanceSerialNumber/riMaintenanceSerialNumber';

let riMaintenanceTraceableCodes = angular.module('riMaintenanceTraceableCodes', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    tipqauicomponent.name,
    manufacturerFindForm.name,
    riMaintenanceSerialNumber.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimaintenance.rimaintenancetraceablecodes', {
                "url":      '/rimaintenancetraceablecodes',
                "template": '<rimaintenancetraceablecodes></rimaintenancetraceablecodes>',
                "params":   {
                    "focusId": null
                }
            });
    })
    .directive('rimaintenancetraceablecodes', riMaintenanceTraceableCodesComponent)
    .factory('riMaintenanceTraceableCodesService', riMaintenanceTraceableCodesService.factory);

export default riMaintenanceTraceableCodes;
