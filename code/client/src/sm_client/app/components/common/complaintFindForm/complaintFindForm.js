// LINT_TAG D8019A1F22CAD8C64160B2314B578E92083D3F486FBF36770DD738EEB6B945B9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import complaintFindFormComponent from './complaintFindForm.component';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import partNumberFindForm from "../partNumberFindForm/partNumberFindForm";
import customerFindForm from "../customerFindForm/customerFindForm";
import productGroupFindForm from "../productGroupFindForm/productGroupFindForm";
import programFindForm from "../programFindForm/programFindForm";
import projectFindForm from "../projectFindForm/projectFindForm";

let complaintFindFormModule = angular.module('complaintfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', messageDialogBox.name,
    partNumberFindForm.name,
    customerFindForm.name,
    productGroupFindForm.name,
    programFindForm.name,
    projectFindForm.name
])
.directive('tipcomplaintfindform', complaintFindFormComponent);

export default complaintFindFormModule;