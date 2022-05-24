// LINT_TAG 5DFFCB987941A0EAC4EA6EC5AFC34FFDB1C6142049A7F3EFB27D3EE3445CCC9A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import caHumanFactoryCategoryFormViewComponent from './caHumanFactoryCategoryFormView.component';
import caHumanFactoryCategoryFormViewService from './caHumanFactoryCategoryFormView.svc';

let caHumanFactoryCategoryFormView = angular.module('caHumanFactoryCategoryFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cahumanfactorycategory.cahumanfactorycategoryformview', {
                url: '/cahumanfactorycategoryformview',
                params: {
                    redirectToState: null
                },
                template: '<cahumanfactorycategoryformview></cahumanfactorycategoryformview>'
            });
    })
.directive('cahumanfactorycategoryformview', caHumanFactoryCategoryFormViewComponent)
.factory('caHumanFactoryCategoryFormViewService', caHumanFactoryCategoryFormViewService.factory);

export default caHumanFactoryCategoryFormView;