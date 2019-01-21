// LINT_TAG FFEE6616462744E569F881D96E90DC1166305CAC4FE67924883DC539976928A5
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
import openLoginIdFindForms from '../../../common/loginIdFindForm/loginIdFindForm';
import reassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';
let dmCategoryFormView = angular.module('dmCategoryFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid', openLoginIdFindForms.name, reassigneeFindForm.name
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