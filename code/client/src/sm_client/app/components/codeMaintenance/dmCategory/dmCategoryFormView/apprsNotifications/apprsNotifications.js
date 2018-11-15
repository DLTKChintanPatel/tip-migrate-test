// LINT_TAG C59F6088D9A22BC059B727D820BBC75F96EED9E7CA9832AFAB0EB88029F29868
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