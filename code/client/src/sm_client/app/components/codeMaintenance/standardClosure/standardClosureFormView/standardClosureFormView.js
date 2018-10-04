// LINT_TAG A5E53EEE4182DD8C3EF28A53D6905B6695B446FB8E90D43E529C553AED0691F2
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