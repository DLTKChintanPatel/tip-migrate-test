// LINT_TAG ACD3771EBE9987ABF04BE67E9913CDD82CF02105C6D3FB14713DD997F320427B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import letterDistributionFormViewComponent from './letterDistributionFormView.component';
import LetterDistributionFormViewService from './letterDistributionFormView.svc';
import Grid from '../../../grid/grid';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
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