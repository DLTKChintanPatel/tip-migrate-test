// LINT_TAG 637278D82FB0F31D22FC46A4D7EDD49A82B05C959DE0F3570175A07FADC96234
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
