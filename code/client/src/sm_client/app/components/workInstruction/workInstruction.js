// LINT_TAG CE32C601EB9BD457C7FD5ACB4FBE1A02A697DFD1BA33995A6B35E27883AE1E8B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import workInstructionComponent from './workInstruction.component';
import workInstructionService from './workInstruction.svc';
import workInstructionDomain from './workInstruction.domain';
import TipAdminUIDrawer from '../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../common/tipqaui/tipqaUi';
import WorkOrderFindForm from '../common/workOrderFindForm/workOrderFindForm';
import RouteCodeFindForm from '../common/routeCodeFindForm/routeCodeFindForm';
import PartNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';
import workInstructionQuery from './workInstructionQuery/workInstructionQuery';
import workInstructionList from './workInstructionList/workInstructionList';
import workInstructionStepRelation from './workInstructionStepRelation/workInstructionStepRelation';
import workInstructionSpecificInstructions from './workInstructionSpecificInstructions/workInstructionSpecificInstructions';
import workInstructionSpecificCriteria from './workInstructionSpecificCriteria/workInstructionSpecificCriteria';
import massUpdateWorkOrder from './workInstructionModals/massUpdateWorkOrder/massUpdateWorkOrder';
import massUpdateRoute from './workInstructionModals/massUpdateRoute/massUpdateRoute';
import traceableConfiguration from "../traceableConfigurationAngularJs/traceableConfiguration";
import workOrderApproval from '../workInstruction/workOrderApproval/workOrderApproval';
import workOrderStepRelation from './workOrderStepRelation/workOrderStepRelation';
import stepOrderFindForm from "../common/stepOrderFindForm/stepOrderFindForm";

let workInstruction = angular.module('app.workinstruction', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'workorderfindform', 'routecodefindform', 'partnumberfindform',
    workInstructionQuery.name, workInstructionList.name, workInstructionStepRelation.name,
    workInstructionSpecificInstructions.name, workInstructionSpecificCriteria.name, traceableConfiguration.name,
    massUpdateWorkOrder.name,
    massUpdateRoute.name,
    workOrderStepRelation.name,
    workOrderApproval.name,
    stepOrderFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction', {
                "url":      '/workinstruction',
                "template": '<workinstruction></workinstruction>'
            });
    })
    .directive('workinstruction', workInstructionComponent)
    .factory('workinstructiondomain', workInstructionDomain.factory)
    .factory('workInstructionService', workInstructionService.factory);

export default workInstruction;
