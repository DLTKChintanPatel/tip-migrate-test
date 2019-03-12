// LINT_TAG 26B3B793F018B3F32044F902A9E8558B304A3F5C9BFACFDB5C9735A27F17705E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import assetNumberFindFormComponent from './assetNumberFindForm.component';
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import assetCategoryFindForm from '../../common/assetCategoryFindForm/assetCategoryFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import customerFindForm from '../../common/customerFindForm/customerFindForm';
import assetFamilyFindForm from '../../common/assetFamilyFindForm/assetFamilyFindForm';
import stockRoomLocFindForm from '../../common/stockRoomLocFindForm/stockRoomLocFindForm';
import treeList from "../../treeList/treeList";
import messageDialogBox from "../../messageDialogBox/messageDialogBox";

let assetNumberFindFormModule = angular.module('assetnumberfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform',
    partNumberFindForm.name,
    assetCategoryFindForm.name,
    SupplierFindForm.name,
    customerFindForm.name,
    assetFamilyFindForm.name,
    stockRoomLocFindForm.name,
    treeList.name,
    messageDialogBox.name,
    assetFamilyFindForm.name
])
.directive('tipassetnumberfindform', assetNumberFindFormComponent);

export default assetNumberFindFormModule;