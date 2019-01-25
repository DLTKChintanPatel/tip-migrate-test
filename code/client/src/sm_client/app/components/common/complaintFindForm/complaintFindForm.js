// LINT_TAG 757B79F53C1EAACA0C7E94D2749F10B0EC97FDC447BD5C31665308680BECDBAB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import complaintFindFormComponent from './complaintFindForm.component';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import partNumber from "../partNumberFindForm/partNumberFindForm";
import customer from "../customerFindForm/customerFindForm";
import productGroup from "../productGroupFindForm/productGroupFindForm";
import program from "../programFindForm/programFindForm";
import project from "../projectFindForm/projectFindForm";

let complaintFindFormModule = angular.module('complaintfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', messageDialogBox.name,
    partNumber.name,
    customer.name,
    productGroup.name,
    program.name,
    project.name,
])
.directive('tipcomplaintfindform', complaintFindFormComponent);

export default complaintFindFormModule;