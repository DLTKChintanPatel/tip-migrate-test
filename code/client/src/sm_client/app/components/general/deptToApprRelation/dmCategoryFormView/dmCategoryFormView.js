// LINT_TAG F544F442DD535A213B74057EFBCC6CA03A956744F002AE3EA43FF30FA19794D0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import dmCategoryFormViewComponent from './dmCategoryFormView.component';
import dmCategoryFormViewService from './dmCategoryFormView.svc';

let dmCategoryFormView = angular.module('dmCategoryFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmcategory.dmcategoryformview', {
                url: '/dmcategoryformview',
                params: {
                    redirectToState: null
                },
                template: '<dmcategoryformview></dmcategoryformview>'
            });
    })
.directive('dmcategoryformview', dmCategoryFormViewComponent)
.factory('dmCategoryFormViewService', dmCategoryFormViewService.factory);

export default dmCategoryFormView;