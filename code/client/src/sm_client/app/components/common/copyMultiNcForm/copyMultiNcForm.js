// LINT_TAG E54932DCB27279EA320D2E8538912365B511E8BF6A1C5B1A70C8FA55ECE250B1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
import WorkCenterFind from '../workCenterFind/workCenterFind';
import FactoryFindForm from '../factoryFindForm/factoryFindForm';
import OperationFindForm from '../operationFindForm/operationFindForm';
import ManufacturerFindForm from '../manufacturerFindForm/manufacturerFindForm';
import SupplierFindForm from '../supplierFindForm/supplierFindForm';
import ProgramFindForm from '../programFindForm/programFindForm';
import ProcessCodeFindForm from '../processCodeFindForm/processCodeFindForm';

let copyMultiNcFormModule = angular.module('copymultincform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar',
    'loginidfindform', 'workorderfindform', 'partnumberfindform', 'contractfindform',
    'projectfindform', 'customerfindform', 'receiverfindform', 'ponumberfindform', 'locationfindform',
    'binlocationfindform', WorkCenterFind.name, 'factoryfindform', 'operationfindform',
    'manufacturerfindform', 'supplierfindform', 'programfindform', 'processcodefindform'
])
    .directive('tipcopymultincform', copyMultiNcFormComponent);

export default copyMultiNcFormModule;