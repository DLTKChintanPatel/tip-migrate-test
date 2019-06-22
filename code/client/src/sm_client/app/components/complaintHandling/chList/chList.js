// LINT_TAG 1D8CBFACCE9566D02FBF1A6CF688156727922EA464E84DB5B356D11C91528209
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import chListService from './chList.svc';
import chListComponent from './chList.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import copyMultiNcForm from '../../common/copyMultiNcForm/copyMultiNcForm';

let chList = angular.module('chList', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'infodrilldownform', 'copymultincform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chlist', {
                url: '/chlist',
                template: '<chlist></chlist>',
                params: {data: null}
            });
    })
.directive('chlist', chListComponent)
.factory('chListService', ['$compile', chListService.factory]);

export default chList;