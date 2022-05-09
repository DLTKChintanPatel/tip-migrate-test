// LINT_TAG A3D31BF012936E79B9A1654DC17687287D4AEC322A4B938D8F8841FF5FD4A0E7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificInstructionApprovalsComponent from './specificInstructionApprovals.component';
import specificInstructionApprovalsService from './specificInstructionApprovals.svc';
import gaApprovals from '../../../common/genericApproval/genericApproval';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let specificInstructionApprovals = angular.module('specificinstructionapprovals', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable', gaApprovals.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.specificinstruction.specificinstructionapprovals', {
                "url":      '/specificinstructionapprovals',
                "template": '<specificinstructionapprovals></specificinstructionapprovals>'
            });
    })
    .directive('specificinstructionapprovals', specificInstructionApprovalsComponent)
    .factory('specificInstructionApprovalsService', specificInstructionApprovalsService.factory);

export default specificInstructionApprovals;