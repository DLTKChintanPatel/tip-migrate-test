// LINT_TAG 198B8368FA6C1D6DF1A07D9B597E7F8A28457B806144F75F8C1E4892539FB9AE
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
import qualitativeIndicator from './qualitativeIndicator/qualitativeIndicator';
import supplierStatus from './supplierStatus/supplierStatus';
import supplierType from './supplierType/supplierType';
import surveyApproval from './surveyApproval/surveyApproval';
import specificInstruction from './specificInstruction/specificInstruction';
import binLocation from './binLocation/binLocation';
import causeCode from './causeCode/causeCode';
import correctiveActionCode from './correctiveActionCode/correctiveActionCode';
import designAuthority from './designAuthority/designAuthority';
import defectCode from './defectCode/defectCode';
import dispositionCode from './dispositionCode/dispositionCode';
import defectLocation from './defectLocation/defectLocation';
import standardClosure from './standardClosure/standardClosure';
import standardDisposition from './standardDisposition/standardDisposition';
import taskCode from './taskCode/taskCode';
import complaintCode from './complaintCode/complaintCode';
import workCenter from './workCenter/workCenter';
import workOrderType from './workOrderType/workOrderType';
import programCode from './programCode/programCode';
import 'angular-ui-sortable';

let codemaintenance = angular.module('app.codemaintenance', [
        'ui.router',
        'ui.bootstrap',
        capabilityCode.name,
        qualitativeIndicator.name,
        supplierStatus.name,
        supplierType.name,
        surveyApproval.name,
        specificInstruction.name,
        binLocation.name,
        causeCode.name,
        correctiveActionCode.name,
        designAuthority.name,
        defectCode.name,
        dispositionCode.name,
        defectLocation.name,
        standardClosure.name,
        standardDisposition.name,
        taskCode.name,
        complaintCode.name,
        workCenter.name,
        workOrderType.name,
        programCode.name,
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
