// LINT_TAG 3E862021DB0B3FB6ACBE5E97CC84C458CEAF2E87E8E9E9B00C037B860C55AC20

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amCommodityToCommonCritComponent from './amCommodityToCommonCrit.component';
import amCommodityToCommonCritService from './amCommodityToCommonCrit.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let amcommoditytocommoncrit = angular.module('amcommoditytocommoncrit', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amcommoditytocommonrelation.amcommoditytocommoncrit', {
                url: '/amcommoditytocommoncrit',
                template: '<amcommoditytocommoncrit></amcommoditytocommoncrit>'
            });
    })
.directive('amcommoditytocommoncrit', amCommodityToCommonCritComponent)
.factory('amCommodityToCommonCritService', amCommodityToCommonCritService.factory);

export default amcommoditytocommoncrit;