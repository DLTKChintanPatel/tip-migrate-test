// LINT_TAG 8012D9162CCA21F47C9F7F70F4F299E38141CC5591A2BA592268866E5FEACBAE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import manufacturerSiteListComponent from './manufacturerSiteList.component';
import manufacturerSiteListService from './manufacturerSiteList.svc';

let manufacturerSiteList = angular.module('manufacturerSiteList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.manufacturersite.manufacturersitelist', {
                url: '/manufacturersitelist',
                template: '<manufacturersitelist></manufacturersitelist>'
            });
    })
    .directive('manufacturersitelist', manufacturerSiteListComponent)
    .factory('manufacturerSiteListService', manufacturerSiteListService.factory);

export default manufacturerSiteList;
