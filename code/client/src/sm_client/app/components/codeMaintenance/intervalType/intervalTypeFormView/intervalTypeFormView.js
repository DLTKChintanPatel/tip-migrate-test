// LINT_TAG B67E26EDE7D0612E72392305A3F6EB9081E5C3FF51CCDEC1FBB1B4267E085EE6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import intervalTypeFormViewComponent from './intervalTypeFormView.component';
import intervalTypeFormViewService from './intervalTypeFormView.svc';


let intervalTypeFormView = angular.module('intervalTypeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.intervaltype.intervaltypeformview', {
                url: '/intervaltypeformview',
                template: '<intervaltypeformview></intervaltypeformview>'
            });
    })
.directive('intervaltypeformview', intervalTypeFormViewComponent)
.factory('intervalTypeFormViewService', intervalTypeFormViewService.factory);

export default intervalTypeFormView;
