// LINT_TAG 3E654B52BEED0582424C189BBBADB477B5A948EDF51995642F06FF710F2DD7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import designAuthorityFormViewComponent from './designAuthorityFormView.component';
import designAuthorityFormViewService from './designAuthorityFormView.svc';

let designAuthorityFormView = angular.module('designAuthorityFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.designauthority.designauthorityformview', {
                url: '/designauthorityformview',
                template: '<designauthorityformview></designauthorityformview>'
            });
    })
.directive('designauthorityformview', designAuthorityFormViewComponent)
.factory('designAuthorityFormViewService', designAuthorityFormViewService.factory);

export default designAuthorityFormView;