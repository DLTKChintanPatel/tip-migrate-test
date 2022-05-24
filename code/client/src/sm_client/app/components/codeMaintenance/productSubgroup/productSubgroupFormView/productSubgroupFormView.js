// LINT_TAG 37E9AF0214B3C5B84B28FD56FDCF02FF8AD24075BB54D71C5F563099B3D48EA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
