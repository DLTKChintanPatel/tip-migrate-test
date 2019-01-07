// LINT_TAG 2CD0978A90937A217C5CD2278FC24A2A05349D0497DFF2238260D4D21360DE09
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