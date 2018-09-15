// LINT_TAG A779AF14B5ED438C52E4E884487F047B3388E7BD90EB2459EDD9DFD73074DBE4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import itemMasterListComponent from './itemMasterList.component';
import itemMasterListService from './itemMasterList.svc';

let itemMasterList = angular.module('itemMasterList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasterlist', {
                url: '/itemmasterlist',
                template: '<itemmasterlist></itemmasterlist>',
            });
    })
.directive('itemmasterlist', itemMasterListComponent)
.factory('itemMasterListService', itemMasterListService.factory);

export default itemMasterList;