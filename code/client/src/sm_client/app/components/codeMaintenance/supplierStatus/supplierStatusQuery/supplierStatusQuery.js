// LINT_TAG 6DEB939CF46FD27004CCC1A5984B5D58D98FEF9B311C100EC900A499023E9C91
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import supplierStatusQueryComponent from './supplierStatusQuery.component';
import supplierStatusQueryService from './supplierStatusQuery.svc';

let supplierStatusQuery = angular.module('supplierStatusQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.supplierstatus.supplierstatusquery', {
                "url":      '/supplierstatusquery',
                "template": '<supplierstatusquery></supplierstatusquery>'
            });
    })
    .directive('supplierstatusquery', supplierStatusQueryComponent)
    .factory('supplierStatusQueryService', supplierStatusQueryService.factory);

export default supplierStatusQuery;