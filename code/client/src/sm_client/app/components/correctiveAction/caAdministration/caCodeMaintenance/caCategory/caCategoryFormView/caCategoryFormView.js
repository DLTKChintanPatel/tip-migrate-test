// LINT_TAG 5DFFCB987941A0EAC4EA6EC5AFC34FFDB1C6142049A7F3EFB27D3EE3445CCC9A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caCategoryFormViewComponent from './caCategoryFormView.component';
import caCategoryFormViewService from './caCategoryFormView.svc';

let caCategoryFormView = angular.module('caCategoryFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cacategory.cacategoryformview', {
                url: '/cacategoryformview',
                params: {
                    redirectToState: null
                },
                template: '<cacategoryformview></cacategoryformview>'
            });
    })
.directive('cacategoryformview', caCategoryFormViewComponent)
.factory('caCategoryFormViewService', caCategoryFormViewService.factory);

export default caCategoryFormView;