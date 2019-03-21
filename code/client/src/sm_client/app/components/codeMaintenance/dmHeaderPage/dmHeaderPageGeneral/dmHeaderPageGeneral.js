// LINT_TAG A04CB62DC43993A390D11860BBC3E151C91A9848CB4A7A4C80156595C2E05436
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import dmHeaderPageGeneralComponent from './dmHeaderPageGeneral.component';
import dmHeaderPageGeneralService from './dmHeaderPageGeneral.svc';

let dmHeaderPageGeneral = angular.module('dmHeaderPageGeneral', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmheaderpage.dmheaderpagegeneral', {
                url: '/dmheaderpagegeneral',
                template: '<dmheaderpagegeneral></dmheaderpagegeneral>'
            });
    })
    .directive('dmheaderpagegeneral', dmHeaderPageGeneralComponent)
    .factory('dmHeaderPageGeneralService', dmHeaderPageGeneralService.factory);

export default dmHeaderPageGeneral;
