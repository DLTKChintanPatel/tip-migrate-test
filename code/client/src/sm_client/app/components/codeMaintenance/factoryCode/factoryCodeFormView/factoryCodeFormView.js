// LINT_TAG 450800D9A9EA762C14D6D8E83C71FBD3D3A17C39C3FDBEA8090FE2EAE3665D44
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryCodeFormViewComponent from './factoryCodeFormView.component';
import factoryCodeFormViewService from './factoryCodeFormView.svc';

let factoryCodeFormView = angular.module('factoryCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.factorycode.factorycodeformview', {
                url: '/factorycodeformview',
                template: '<factorycodeformview></factorycodeformview>'
            });
    })
.directive('factorycodeformview', factoryCodeFormViewComponent)
.factory('factoryCodeFormViewService', factoryCodeFormViewService.factory);

export default factoryCodeFormView;
