// LINT_TAG DAFAA3EC8DED94F1FD65096D69530DCAAAA62BC132ED63E3F908D6CC5E1587FD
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
import * as dx from 'DevExpress/dist/js/dx.all';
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
    .factory('specificInstructionService', specificInstructionService.factory)
    .factory('specificInstructionDomain', specificInstructionDomain.factory);

export default specificInstruction;
