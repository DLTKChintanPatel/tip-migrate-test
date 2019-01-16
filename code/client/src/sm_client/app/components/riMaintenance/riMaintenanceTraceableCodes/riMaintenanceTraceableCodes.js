// LINT_TAG E2956F6033E4B13A00119F5D298627DF03300639DEF2511836A7B857A43FB028
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riMaintenanceTraceableCodesComponent from './riMaintenanceTraceableCodes.component';
import riMaintenanceTraceableCodesService from './riMaintenanceTraceableCodes.svc';
import manufacturerFindForm from '../../common/manufacturerFindForm/manufacturerFindForm';
import tipqauicomponent from '../../common/tipqaui/tipqaUi';

let riMaintenanceTraceableCodes = angular.module('riMaintenanceTraceableCodes', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    tipqauicomponent.name,
    manufacturerFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimaintenance.rimaintenancetraceablecodes', {
                url: '/rimaintenancetraceablecodes',
                template: '<rimaintenancetraceablecodes></rimaintenancetraceablecodes>',
                params: {
                    focusId: null
                }
            });
    })
.directive('rimaintenancetraceablecodes', riMaintenanceTraceableCodesComponent)
.factory('riMaintenanceTraceableCodesService', riMaintenanceTraceableCodesService.factory);

export default riMaintenanceTraceableCodes;
