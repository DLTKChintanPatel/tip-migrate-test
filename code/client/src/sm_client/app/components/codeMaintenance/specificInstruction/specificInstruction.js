// LINT_TAG F40A90C867F4DDBA77EC231E2C57F0FA7E0F382D37F432D5F40C2A8EE3545959
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificInstructionComponent from './specificInstruction.component';
import specificInstructionDomain from './specificInstruction.domain';
import specificInstructionService from './specificInstruction.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import specificInstructionQuery from './specificInstructionQuery/specificInstructionQuery';
import specificInstructionList from './specificInstructionList/specificInstructionList';
import specificInstructionDetails from './specificInstructionDetails/specificInstructionDetails';
import specificInstructionApprovals from './specificInstructionApprovals/specificInstructionApprovals';

let specificInstruction = angular.module('app.codemaintenance.specificinstruction', [
    'ui.router',
    'ui.bootstrap',
    specificInstructionQuery.name,
    specificInstructionList.name,
    specificInstructionDetails.name,
    specificInstructionApprovals.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.specificinstruction', {
                "url":      '/specificinstruction',
                "abstract": true,
                "template": '<specificinstruction></specificinstruction>'
            });
    })
    .directive('specificinstruction', specificInstructionComponent)
    .factory('specificInstructionService', specificInstructionService.factory)
    .factory('specificInstructionDomain', specificInstructionDomain.factory);

export default specificInstruction;