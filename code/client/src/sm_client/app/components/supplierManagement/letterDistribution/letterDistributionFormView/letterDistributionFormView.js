// LINT_TAG 2372399F5738640974F9335409D67531AAD6F2E20B0E4B635B20D76531E692C1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import letterDistributionFormViewComponent from './letterDistributionFormView.component';
import LetterDistributionFormViewService from './letterDistributionFormView.svc';
import Grid from '../../../grid/grid';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm';
import 'angular-ui-sortable';

let letterDistributionFormView = angular.module('letterDistributionFormView', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap',
    'ui.sortable', 'adminuidrawer', 'tipqauicomponent', 'supplierfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.letterdistribution.letterdistributionformview', {
                "url":      '/letterdistributionformview',
                "template": '<letterdistributionformview></letterDistributionformview>'
            });
    })
    .directive('letterdistributionformview', letterDistributionFormViewComponent)
    .factory('letterDistributionFormViewService', LetterDistributionFormViewService.factory);
export default letterDistributionFormView;