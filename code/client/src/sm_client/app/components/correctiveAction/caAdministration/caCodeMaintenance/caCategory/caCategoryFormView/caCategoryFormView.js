// LINT_TAG 663FA1483C8380D5BFE236251A52B41F14EF14323CBEECFC2EAD8271B9E11C5F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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