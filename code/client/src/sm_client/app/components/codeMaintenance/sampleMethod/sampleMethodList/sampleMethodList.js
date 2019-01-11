// LINT_TAG FB7D74EA056C39CCE19043E608C481D1753D0BB676C4649F73E96DB08BB8ABA8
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
