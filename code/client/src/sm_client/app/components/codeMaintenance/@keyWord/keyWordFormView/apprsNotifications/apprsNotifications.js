// LINT_TAG 893645DCDE5DE5F0EF7479058B6308498D049032BC6FCD6ECBE72CD396C8A552
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import apprsNotificationsComponent from './apprsNotifications.component';
import apprsNotificationsService from './apprsNotifications.svc';

let apprsNotifications = angular.module('apprsNotifications', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmcategory.dmcategoryformview.apprsnotifications', {
                url: '/apprsnotifications',
                params: {
                    redirectToState: null
                },
                template: '<apprsnotifications></apprsnotifications>'
            });
    })
.directive('apprsnotifications', apprsNotificationsComponent)
.factory('apprsNotificationsService', apprsNotificationsService.factory);

export default apprsNotifications;