// LINT_TAG 28236C91AAE10547A96AF8929B8184C6ED55CA89FEFE9AD656EEB7B456C3F94C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
