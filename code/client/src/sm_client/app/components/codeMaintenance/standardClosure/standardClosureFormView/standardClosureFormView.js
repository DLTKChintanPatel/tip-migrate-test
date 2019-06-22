// LINT_TAG C96345B26C3C649B719A0010669C83B4D01C7516154B629BFB2B93E703F4482A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import standardClosureFormViewComponent from './standardClosureFormView.component';
import standardClosureFormViewService from './standardClosureFormView.svc';

let standardClosureFormView = angular.module('standardclosureFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standardclosure.standardclosureformview', {
                url: '/standardclosureformview',
                template: '<standardclosureformview></standardclosureformview>'
            });
    })
.directive('standardclosureformview', standardClosureFormViewComponent)
.factory('standardClosureFormViewService', standardClosureFormViewService.factory);

export default standardClosureFormView;