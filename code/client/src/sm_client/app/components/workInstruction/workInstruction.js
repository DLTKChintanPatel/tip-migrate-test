// LINT_TAG F532D876CCC0E8960078E856A9A9B31531D5AD2A861F13A9301122F6AEDD3888
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import workInstructionComponent from './workInstruction.component';
import workInstructionService from './workInstruction.svc';
import workInstructionDomain from './workInstruction.domain';
import TipAdminUIDrawer from '../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../common/tipqaUi/tipqaUi';
import WorkOrderFindForm from '../common/workOrderFindForm/workOrderFindForm';
import RouteCodeFindForm from '../common/routeCodeFindForm/routeCodeFindForm';
import PartNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';
import workInstructionQuery from './workInstructionQuery/workInstructionQuery';
import workInstructionList from './workInstructionList/workInstructionList';
import workInstructionStepRelation from './workInstructionStepRelation/workInstructionStepRelation';
import workInstructionSpecificInstructions from './workInstructionSpecificInstructions/workInstructionSpecificInstructions';
import workInstructionSpecificCriteria from './workInstructionSpecificCriteria/workInstructionSpecificCriteria';

let workInstruction = angular.module('app.workinstruction', [
    'ui.router','dx','ngSanitize','app.common','workorderfindform','routecodefindform','partnumberfindform',
     workInstructionQuery.name, workInstructionList.name, workInstructionStepRelation.name,
     workInstructionSpecificInstructions.name, workInstructionSpecificCriteria.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction', {
                url: '/workinstruction',
                template: '<workinstruction></workinstruction>'
            });
    })
.directive('workinstruction', workInstructionComponent)
.factory('workinstructiondomain', workInstructionDomain.factory)
.factory('workInstructionService', workInstructionService.factory);

export default workInstruction;