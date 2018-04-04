'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import codeMaintenanceComponent from './codeMaintenance.component';
import codeMaintenanceDomain from './codeMaintenance.domain';
import capabilityCode from './capabilityCode/capabilityCode';
import operationCode from './operationCode/operationCode';
import qualitativeIndicator from './qualitativeIndicator/qualitativeIndicator';
import supplierStatus from './supplierStatus/supplierStatus';
import supplierType from './supplierType/supplierType';
import surveyApproval from './surveyApproval/surveyApproval';
import 'angular-ui-sortable';

let codemaintenance = angular.module('app.codemaintenance', [
        'ui.router',
        'ui.bootstrap',
        capabilityCode.name,
        operationCode.name,
        qualitativeIndicator.name,
        supplierStatus.name,
        supplierType.name,
        surveyApproval.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance', {
                abstract: true,
                url: '/codemaintenance',
                template: '<codemaintenance></codemaintenance>'
            });
    })
    .directive('codemaintenance', codeMaintenanceComponent)
    .factory('codemaintenancedomain', codeMaintenanceDomain.factory);
export default codemaintenance;
