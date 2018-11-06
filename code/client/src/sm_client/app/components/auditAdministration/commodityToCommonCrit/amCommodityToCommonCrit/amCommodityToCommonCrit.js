// LINT_TAG 2337E710FC1FE3297F09536D7ECC574579A5507463EF038AEB2D7E0A9E7EF57E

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