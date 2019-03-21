// LINT_TAG 29A64C0D783C05DA02108F60F7A6EA22BBDD541BDFCB25B9FB977911597453EE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import dmHeaderPageBodyComponent from './dmHeaderPageBody.component';
import dmHeaderPageBodyService from './dmHeaderPageBody.svc';

let dmHeaderPageBody = angular.module('dmHeaderPageBody', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmheaderpage.dmheaderpagebody', {
                url: '/dmheaderpagebody',
                template: '<dmheaderpagebody></dmheaderpagebody>'
            });
    })
    .directive('dmheaderpagebody', dmHeaderPageBodyComponent)
    .factory('dmHeaderPageBodyService', dmHeaderPageBodyService.factory);

export default dmHeaderPageBody;
