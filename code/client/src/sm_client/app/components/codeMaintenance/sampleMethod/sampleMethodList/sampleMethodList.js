// LINT_TAG F316C12D7D6040B7A52D9711AA3CFA559A3DEB33ADE72D6FCCE4970154FDA8D7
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
