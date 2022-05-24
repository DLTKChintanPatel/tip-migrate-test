'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import complaintCodeListComponent from './complaintCodeList.component';
import complaintCodeListService from './complaintCodeList.svc';

let complaintCodeList = angular.module('complaintCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.complaintcode.complaintcodelist', {
                url: '/complaintcodelist',
                template: '<complaintcodelist></complaintcodelist>'
            });
    })
.directive('complaintcodelist', complaintCodeListComponent)
.factory('complaintCodeListService', complaintCodeListService.factory);

export default complaintCodeList;