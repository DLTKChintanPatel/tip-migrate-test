// LINT_TAG D483EB9A48A856E10E7CCB5EF600DE98F612CDA7D77F1328A7E038FBF9A7E279
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import specificInstructionDetailsComponent from '../../../../codeMaintenance/specificInstruction/specificInstructionDetails/specificInstructionDetails.component';

let mfgSpecificInstructionDetails = angular.module('mfgspecificinstructiondetails', [
    'ui.router','dx','ngSanitize','ui.sortable'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails', {
            url: '/mfgspecificinstructiondetails',
            template: '<mfgspecificinstructiondetails></mfgspecificinstructiondetails>',
            params: {
                invokeCreateNew : false,
                initialValues: null
            }
        });
})
.directive('mfgspecificinstructiondetails', specificInstructionDetailsComponent)

export default mfgSpecificInstructionDetails;
