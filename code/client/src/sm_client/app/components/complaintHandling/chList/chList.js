// LINT_TAG D4C4F96ED154ECBCF2C1C8580BC61946351AC3155C6397D3EE870B9C40E69CAA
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