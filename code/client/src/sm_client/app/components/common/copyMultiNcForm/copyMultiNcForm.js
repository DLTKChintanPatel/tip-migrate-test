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
import '../loginIdFindForm/loginIdFindForm';
import '../workOrderFindForm/workOrderFindForm';
import '../partNumberFindForm/partNumberFindForm';
import '../contractFindForm/contractFindForm';
import '../projectFindForm/projectFindForm';
import '../customerFindForm/customerFindForm';
import '../receiverFindForm/receiverFindForm';
import '../poNumberFindForm/poNumberFindForm';
import '../locationFindForm/locationFindForm';
import '../binLocationFindForm/binLocationFindForm';
import WorkCenterFind from '../workCenterFind/workCenterFind';
import '../factoryFindForm/factoryFindForm';
import '../operationFindForm/operationFindForm';
import '../manufacturerFindForm/manufacturerFindForm';
import '../supplierFindForm/supplierFindForm';
import '../programFindForm/programFindForm';
import '../processCodeFindForm/processCodeFindForm';

let copyMultiNcFormModule = angular.module('copymultincform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar',
    'loginidfindform', 'workorderfindform', 'partnumberfindform', 'contractfindform',
    'projectfindform', 'customerfindform', 'receiverfindform', 'ponumberfindform', 'locationfindform',
    'binlocationfindform', WorkCenterFind.name, 'factoryfindform', 'operationfindform',
    'manufacturerfindform', 'supplierfindform', 'programfindform', 'processcodefindform'
])
    .directive('tipcopymultincform', copyMultiNcFormComponent);

export default copyMultiNcFormModule;