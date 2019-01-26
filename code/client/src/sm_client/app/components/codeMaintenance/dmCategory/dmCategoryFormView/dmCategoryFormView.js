// LINT_TAG 702576B191EE45916124C8A67A3F86ECFE02263CE8249896D55E2F5AD7781EAC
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