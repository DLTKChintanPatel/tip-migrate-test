// LINT_TAG 4B8C307C7D2519A5DECB28AC7030856E39BF0E2CB2E260419B431DD830815FF5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import copyMultiNcFormComponent from './copyMultiNcForm.component';
import loginIdFindForm from '../loginIdFindForm/loginIdFindForm';
import WorkOrderFindForm from '../workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../partNumberFindForm/partNumberFindForm';
import ContractFindForm from '../contractFindForm/contractFindForm';
import ProjectFindForm from '../projectFindForm/projectFindForm';
import CustomerFindForm from '../customerFindForm/customerFindForm';
import ReceiverFindForm from '../receiverFindForm/receiverFindForm';
import PoNumberFindForm from '../poNumberFindForm/poNumberFindForm';
import LocationFindForm from '../locationFindForm/locationFindForm';
import BinLocationFindForm from '../binLocationFindForm/binLocationFindForm';
import WorkCenterFindForm from '../workCenterFindForm/workCenterFindForm';
import FactoryFindForm from '../factoryFindForm/factoryFindForm';
import OperationFindForm from '../operationFindForm/operationFindForm';
import ManufacturerFindForm from '../manufacturerFindForm/manufacturerFindForm';
import SupplierFindForm from '../supplierFindForm/supplierFindForm';
import ProgramFindForm from '../programFindForm/programFindForm';
import ProcessCodeFindForm from '../processCodeFindForm/processCodeFindForm';

let copyMultiNcFormModule = angular.module('copymultincform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar',
    'loginidfindform', 'workorderfindform', 'partnumberfindform', 'contractfindform',
    'projectfindform','customerfindform','receiverfindform','ponumberfindform','locationfindform',
    'binlocationfindform','workcenterfindform','factoryfindform', 'operationfindform',
    'manufacturerfindform','supplierfindform','programfindform','processcodefindform'
])
.directive('tipcopymultincform', copyMultiNcFormComponent);

export default copyMultiNcFormModule;