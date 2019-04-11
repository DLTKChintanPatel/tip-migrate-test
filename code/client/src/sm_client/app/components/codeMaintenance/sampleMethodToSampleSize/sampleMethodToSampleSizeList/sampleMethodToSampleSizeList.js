// LINT_TAG E974AAB1D6ECB40361A4AC2F3216A35A36C0EE90A572F2C6A942EEDAE04598F9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import sampleMethodToSampleSizeListComponent from './sampleMethodToSampleSizeList.component';
import sampleMethodToSampleSizeListService from './sampleMethodToSampleSizeList.svc';

let sampleMethodToSampleSizeList = angular.module('sampleMethodToSampleSizeList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizelist', {
                url: '/samplemethodtosamplesizelist',
                template: '<samplemethodtosamplesizelist></samplemethodtosamplesizelist>'
            });
    })
    .directive('samplemethodtosamplesizelist', sampleMethodToSampleSizeListComponent)
    .factory('sampleMethodToSampleSizeListService', sampleMethodToSampleSizeListService.factory);

export default sampleMethodToSampleSizeList;
