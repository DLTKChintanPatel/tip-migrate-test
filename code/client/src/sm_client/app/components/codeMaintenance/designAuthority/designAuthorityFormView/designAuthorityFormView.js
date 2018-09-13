// LINT_TAG 19E1920B7A1832DF264FAC6657C46526D44E283E5380B374D95488163612EE66
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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