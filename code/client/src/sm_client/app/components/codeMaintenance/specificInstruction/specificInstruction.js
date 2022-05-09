// LINT_TAG 5F0A4AD5B563E2D00259A84386FBD3E573CF351EA3721AFD6DEDDE2C918F83B4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificInstructionComponent from './specificInstruction.component';
import specificInstructionDomain from './specificInstruction.domain';
import SpecificInstructionService from './specificInstruction.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import specificInstructionQuery from './specificInstructionQuery/specificInstructionQuery';
import specificInstructionList from './specificInstructionList/specificInstructionList';
import specificInstructionDetails from './specificInstructionDetails/specificInstructionDetails';
import specificInstructionApprovals from './specificInstructionApprovals/specificInstructionApprovals';
import routeCodeFindForm from '../../common/routeCodeFindForm/routeCodeFindForm';

let specificInstruction = angular.module('app.codemaintenance.specificinstruction', [
    'ui.router',
    'ui.bootstrap',
    specificInstructionQuery.name,
    specificInstructionList.name,
    specificInstructionDetails.name,
    specificInstructionApprovals.name,
    routeCodeFindForm.name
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
    .factory('specificInstructionService', SpecificInstructionService.factory)
    .factory('specificInstructionDomain', specificInstructionDomain.factory);

export default specificInstruction;
