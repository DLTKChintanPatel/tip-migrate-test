// LINT_TAG 3763FF5882A86C11009D39D1143DE5034566A6324B53AAB335C06E9ECCD61BDD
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