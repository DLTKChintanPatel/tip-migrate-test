// LINT_TAG 71A171DB177BE4C30C682FA583D3139B1DE989B9B10AC164579E3928C56F6EE8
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

let supplierCategory = angular.module('app.suppliercategory', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap', 'ui.sortable', 'adminuidrawer',
    'tipqauicomponent', 'zoommemoform', 'infodrilldownform', messageDialogBoxService.name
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
