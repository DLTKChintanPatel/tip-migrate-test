// LINT_TAG 822585F7A150F9E79DB5F575153C9CE485430295C16B5DFB3AC6A09F26B86759
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import supplierQueryComponent from './supplierQuery.component';
import supplierQueryService from './supplierQuery.svc';
import queryBuilder from '../../common/queryBuilder/queryBuilder';
import MessageDialogBox from '../../messageDialogBox/messageDialogBox';

let supplierQuery = angular.module('supplierquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'querybuilder', MessageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.supplierquery', {
                "url":      '/supplierquery',
                "template": '<supplierquery></supplierquery>'
            });
    })
    .directive('supplierquery', supplierQueryComponent)
    .factory('supplierQueryService', supplierQueryService.factory);

export default supplierQuery;