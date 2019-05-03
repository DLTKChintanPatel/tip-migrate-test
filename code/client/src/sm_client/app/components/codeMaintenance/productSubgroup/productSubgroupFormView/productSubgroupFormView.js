// LINT_TAG 770404AEEF007897AEB6A586E4986AC38D3A9E76C60DC2C502EB24A6DBEF49A1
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
