'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import byCommodityCodeComponent from './byCommodityCode.component';
import ByCommodityCodeService from './byCommodityCode.svc';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import 'angular-ui-sortable';

let byCommodityCode = angular.module('bycommoditycode', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
    'ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.viewmonthlyresults.bycommoditycode', {
                url: '/bycommoditycode',
                template: '<bycommoditycode></bycommoditycode>'
            });
    })
.directive('bycommoditycode', byCommodityCodeComponent)
.factory('byCommodityCodeService', ByCommodityCodeService.factory);
export default byCommodityCode;