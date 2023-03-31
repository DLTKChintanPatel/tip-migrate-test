// LINT_TAG B0DC96217933D01369E003243699F9651696C8B5198A00D345F05F60354B2464
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import assetNumberFindFormComponent from './assetNumberFindForm.component';
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import assetCategoryFindForm from '../../common/assetCategoryFindForm/assetCategoryFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import customerFindForm from '../../common/customerFindForm/customerFindForm';
import assetFamilyFindForm from '../../common/assetFamilyFindForm/assetFamilyFindForm';
import stockRoomLocFindForm from '../../common/stockRoomLocFindForm/stockRoomLocFindForm';
import locationCodeFindForm from '../../common/locationFindForm/locationFindForm';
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
    locationCodeFindForm.name,
    treeList.name,
    messageDialogBox.name,
    assetFamilyFindForm.name
])
    .directive('tipassetnumberfindform', assetNumberFindFormComponent);

export default assetNumberFindFormModule;