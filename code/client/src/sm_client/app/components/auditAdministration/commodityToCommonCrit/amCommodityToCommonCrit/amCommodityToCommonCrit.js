// LINT_TAG AFBCAEEB9912E78C6800E6E01A6DE3A1099456E64A7C5A16E9F2048803ED3435

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amCommodityToCommonCritComponent from './amCommodityToCommonCrit.component';
import amCommodityToCommonCritService from './amCommodityToCommonCrit.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import commonCriteriaFindForm from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let amcommoditytocommoncrit = angular.module('amcommoditytocommoncrit', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable', commonCriteriaFindForm.name, messageDialogBox.name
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