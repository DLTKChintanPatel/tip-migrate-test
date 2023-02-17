// LINT_TAG CD9A38B1917CB456A448F26132969EA976FED34614DF6356778DAF36FD3AD7AC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import supplierCategoryComponent from './supplierCategory.component';
import SupplierCategoryDomain from './supplierCategory.domain';
import SupplierCategoryService from './supplierCategory.svc';
import Grid from '../grid/grid';
import TipAdminUIDrawer from '../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../common/tipqaui/tipqaUi';
import { openZoomMemoForm } from '../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
import messageDialogBoxService from '../../components/messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';
import supplierCategoryUiConfig from "./supplierCategoryUiConfig/supplierCategoryUiConfig";
import dataSegmentFindForm from '../common/dataSegmentFindForm/dataSegmentFindForm';

let supplierCategory = angular.module('app.suppliercategory', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap', 'ui.sortable', TipAdminUIDrawer.name,
    'tipqauicomponent', 'zoommemoform', 'infodrilldownform', messageDialogBoxService.name,
    supplierCategoryUiConfig.name,
    dataSegmentFindForm.name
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
