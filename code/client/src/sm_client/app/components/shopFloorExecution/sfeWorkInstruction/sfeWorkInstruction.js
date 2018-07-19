'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sfeWorkInstructionComponent from './sfeWorkInstruction.component';
import sfeWorkInstructionService from './sfeWorkInstruction.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import RouteCodeFindForm from '../../common/routeCodeFindForm/routeCodeFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import sfeWorkInstructionQuery from './sfeWorkInstructionQuery/sfeWorkInstructionQuery';
import sfeWorkInstructionList from './sfeWorkInstructionList/sfeWorkInstructionList';
import sfeWorkInstructionStepRelation from './sfeWorkInstructionStepRelation/sfeWorkInstructionStepRelation';
import sfeWorkInstructionSpecificInstructions from './sfeWorkInstructionSpecificInstructions/sfeWorkInstructionSpecificInstructions';
import sfeWorkInstructionSpecificCriteria from './sfeWorkInstructionSpecificCriteria/sfeWorkInstructionSpecificCriteria';

let sfeWorkInstruction = angular.module('sfeworkinstruction', [
    'ui.router','dx','ngSanitize','app.common','workorderfindform','routecodefindform','partnumberfindform',
     sfeWorkInstructionQuery.name, sfeWorkInstructionList.name, sfeWorkInstructionStepRelation.name,
     sfeWorkInstructionSpecificInstructions.name, sfeWorkInstructionSpecificCriteria.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeworkinstruction', {
                url: '/sfeworkinstruction',
                template: '<sfeworkinstruction></sfeworkinstruction>'
            });
    })
.directive('sfeworkinstruction', sfeWorkInstructionComponent)
.factory('sfeWorkInstructionService', sfeWorkInstructionService.factory);

export default sfeWorkInstruction;