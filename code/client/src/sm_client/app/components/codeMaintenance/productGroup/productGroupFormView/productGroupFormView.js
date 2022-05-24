// LINT_TAG 8BFED66FB8B86F6D9EC1AAC6368C29BF43259B1139E6B4CA4D1CAA68C77B8760
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import productGroupFormViewComponent from './productGroupFormView.component';
import productGroupFormViewService from './productGroupFormView.svc';

let productGroupFormView = angular.module('productGroupFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.productgroup.productgroupformview', {
                "url":      '/productgroupformview',
                "template": '<productgroupformview></productgroupformview>'
            });
    })
    .directive('productgroupformview', productGroupFormViewComponent)
    .factory('productGroupFormViewService', productGroupFormViewService.factory);

export default productGroupFormView;
