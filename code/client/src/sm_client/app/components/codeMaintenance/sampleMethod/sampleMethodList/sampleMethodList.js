// LINT_TAG D998174E21D78EDC7003C9078574EBC4944F2C343646EA116A0C2B7B1944C19D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import sampleMethodListComponent from './sampleMethodList.component';
import sampleMethodListService from './sampleMethodList.svc';

let sampleMethodList = angular.module('sampleMethodList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.samplemethod.samplemethodlist', {
                url: '/samplemethodlist',
                template: '<samplemethodlist></samplemethodlist>'
            });
    })
    .directive('samplemethodlist', sampleMethodListComponent)
    .factory('sampleMethodListService', sampleMethodListService.factory);

export default sampleMethodList;
