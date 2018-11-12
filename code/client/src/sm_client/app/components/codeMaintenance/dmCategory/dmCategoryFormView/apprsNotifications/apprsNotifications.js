// LINT_TAG F544F442DD535A213B74057EFBCC6CA03A956744F002AE3EA43FF30FA19794D0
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