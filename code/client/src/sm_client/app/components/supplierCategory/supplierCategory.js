// LINT_TAG B8A7D9422550CA6378CC588D1825D2DCC982698461C0F3E8894E744B3C1AE576
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import supplierCategoryComponent from './supplierCategory.component';
import SupplierCategoryDomain from './supplierCategory.domain';
import SupplierCategoryService from './supplierCategory.svc';
import Grid from '../grid/grid';
import TipAdminUIDrawer from '../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../common/tipqaUi/tipqaUi';
import { openZoomMemoForm } from '../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
import messageDialogBoxService from '../../components/messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';
import supplierCategoryUiConfig from "./supplierCategoryUiConfig/supplierCategoryUiConfig";

let supplierCategory = angular.module('app.suppliercategory', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap', 'ui.sortable', 'adminuidrawer',
    'tipqauicomponent', 'zoommemoform', 'infodrilldownform', messageDialogBoxService.name,
    supplierCategoryUiConfig.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliercategory', {
                "url":      '/suppliercategory',
                "template": '<suppliercategory></suppliercategory>'
            });
    })
    .directive('suppliercategory', supplierCategoryComponent)
    .factory('supplierCategoryService', SupplierCategoryService.factory)
    .factory('suppliercategorydomain', SupplierCategoryDomain.factory);
export default supplierCategory;
