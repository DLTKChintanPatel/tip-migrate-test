// LINT_TAG 6EE33E3B120E9B954BFDACA3B1B51DB524212F19AF9C9C48E289E8026224A41E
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
