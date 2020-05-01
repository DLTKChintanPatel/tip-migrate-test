'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import letterDistributionComponent from './letterDistribution.component';
import LetterDistributionService from './letterDistribution.svc';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import 'angular-ui-sortable';

let letterDistribution = angular.module('letterdistribution', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
    'ui.sortable','adminuidrawer','tipqauicomponent', 'supplierfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.letterdistribution', {
                url: '/letterdistribution',
                template: '<letterdistribution></letterdistribution>'
            });
    })
.directive('letterdistribution', letterDistributionComponent)
.factory('letterDistributionService', LetterDistributionService.factory)
export default letterDistribution;