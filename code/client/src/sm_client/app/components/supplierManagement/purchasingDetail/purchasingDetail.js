// LINT_TAG 3831383A56B69F5D8CA24C171C0E3AB5717668DC07965572C77A64A9F53D4E39
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import purchasingDetailComponent from './purchasingDetail.component';
import PurchasingDetailService from './purchasingDetail.svc';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import 'angular-ui-sortable';
import gridView from './gridView/gridView';
import poLine from './poLine/poLine';
import queryBuild from './queryBuild/queryBuild';
import receipts from './receipts/receipts';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import shipments from './shipments/shipments';

let purchasingDetail = angular.module('purchasingdetail', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
    'ui.sortable','adminuidrawer','tipqauicomponent', 'infodrilldownform',
    gridView.name,
    poLine.name,
    receipts.name,
    queryBuild.name,
    shipments.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.purchasingdetail', {
                url: '/purchasingdetail',
                abstract: true,
                template: '<purchasingdetail></purchasingdetail>'
            });
    })
.directive('purchasingdetail', purchasingDetailComponent)
.factory('purchasingDetailService', PurchasingDetailService.factory)
export default purchasingDetail;