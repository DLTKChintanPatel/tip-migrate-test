// LINT_TAG E8038A1A81B89759A47F57ED6CD5B6FE71D6A82A785AFF6C1F31A8E61C309A1D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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