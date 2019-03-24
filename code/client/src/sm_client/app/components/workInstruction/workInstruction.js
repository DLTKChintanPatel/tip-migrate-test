// LINT_TAG F3784DAEC8DDBCB88AC0736E3D8968F51FE63B72A166A61706033FD2BD041022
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
import massUpdateWorkOrder from './workInstructionModals/massUpdateWorkOrder/massUpdateWorkOrder';
import traceableConfiguration from "../traceableConfiguration/traceableConfiguration";

let workInstruction = angular.module('app.workinstruction', [
    'ui.router','dx','ngSanitize','app.common','workorderfindform','routecodefindform','partnumberfindform',
     workInstructionQuery.name, workInstructionList.name, workInstructionStepRelation.name,
     workInstructionSpecificInstructions.name, workInstructionSpecificCriteria.name, traceableConfiguration.name,
     massUpdateWorkOrder.name,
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