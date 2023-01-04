// LINT_TAG 48625D75AB2B26458296FF3B20C77EAFA7D7A3E23AE63816BBC2F6F6BB37C31C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import caSupplierRecoveryPopUpComponent from './caSupplierRecoveryPopUp.component';
import treeList from "../../treeList/treeList";
import messageDialogBox from "../../messageDialogBox/messageDialogBox";

let caSupplierRecoveryPopUpModule = angular.module('casupplierrecoverypopup', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform',
    treeList.name,
    messageDialogBox.name
])
    .directive('tipcasupplierrecoverypopup', caSupplierRecoveryPopUpComponent);

export default caSupplierRecoveryPopUpModule;