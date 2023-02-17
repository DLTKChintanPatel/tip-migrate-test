// LINT_TAG 557D597260E6B78101327724935C3BF7936A07FE4FE4199AAF7ED9CD98263B0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificInstructionApprovalsComponent from './specificInstructionApprovals.component';
import specificInstructionApprovalsService from './specificInstructionApprovals.svc';
// import gaApprovals from '../../../common/genericApproval/genericApproval';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let specificInstructionApprovals = angular.module('specificinstructionapprovals', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable',
    //  gaApprovals.name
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