'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import assetNumberFindFormComponent from './assetNumberFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import assetCategoryFindForm from '../../common/assetCategoryFindForm/assetCategoryFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
// import customerFindForm from '../../common/customerFindForm/customerFindForm';
import assetFamilyFindForm from '../../common/assetFamilyFindForm/assetFamilyFindForm';
import stockRoomLocFindForm from '../../common/stockRoomLocFindForm/stockRoomLocFindForm';

let assetNumberFindFormModule = angular.module('assetnumberfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform',
    partNumberFindForm.name,
    assetCategoryFindForm.name,
    SupplierFindForm.name,
    // customerFindForm,
    assetFamilyFindForm.name,
    stockRoomLocFindForm.name
])
.directive('tipassetnumberfindform', assetNumberFindFormComponent);

export default assetNumberFindFormModule;