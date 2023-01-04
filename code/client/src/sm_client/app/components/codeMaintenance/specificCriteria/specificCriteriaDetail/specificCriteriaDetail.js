// LINT_TAG A9FB6B7767AD7C70F5040164E7E7F1185FBF16297CAA8CE448CD4A5E559FDFE6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import specificCriteriaDetailComponent from './specificCriteriaDetail.component';
import specificCriteriaDetailService from './specificCriteriaDetail.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let specificCriteriaDetail = angular.module('specificCriteriaDetail', [
	'ui.router','dx','ngSanitize','app.common', 'grid', infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.specificcriteria.specificcriteriadetail', {
                url: '/specificcriteriadetail',
                template: '<specificcriteriadetail></specificcriteriadetail>'
            });
    })
.directive('specificcriteriadetail', specificCriteriaDetailComponent)
.factory('specificCriteriaDetailService', specificCriteriaDetailService.factory);

export default specificCriteriaDetail;