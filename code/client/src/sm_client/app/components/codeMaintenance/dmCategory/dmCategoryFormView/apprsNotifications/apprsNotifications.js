// LINT_TAG C65EB089F495BA79D7A1A773987940DCB78C14848B82041331BCF122842C842C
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