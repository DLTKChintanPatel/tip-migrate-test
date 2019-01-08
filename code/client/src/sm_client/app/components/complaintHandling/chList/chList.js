// LINT_TAG E827CD3CD880513CF95A7A5513C818F6263435185F05D82268F410DAB7DA93E9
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
                template: '<chlist></chlist>'
            });
    })
.directive('chlist', chListComponent)
.factory('chListService', ['$compile', chListService.factory]);

export default chList;