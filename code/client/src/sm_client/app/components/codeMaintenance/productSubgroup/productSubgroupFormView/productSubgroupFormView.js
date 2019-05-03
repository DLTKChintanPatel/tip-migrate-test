// LINT_TAG B75AB5EBF381B5B3896D2061FA66F37C9D319189C3D9A69DD2E9D62CFAC4B466
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import productSubgroupFormViewComponent from './productSubgroupFormView.component';
import productSubgroupFormViewService from './productSubgroupFormView.svc';

let productSubgroupFormView = angular.module('productSubgroupFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.productsubgroup.productsubgroupformview', {
                "url":      '/productsubgroupformview',
                "template": '<productsubgroupformview></productsubgroupformview>'
            });
    })
    .directive('productsubgroupformview', productSubgroupFormViewComponent)
    .factory('productSubgroupFormViewService', productSubgroupFormViewService.factory);

export default productSubgroupFormView;
