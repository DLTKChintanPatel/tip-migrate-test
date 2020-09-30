// LINT_TAG D6B34B832E550CB2704DCA69643FC51A1E469A6EBA58D861750E4B97A3A07058
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import apqSubscriptionComponent from './apqSubscription.component';
import apqSubscriptionService from './apqSubscription.svc';

let apqSubscriptionModule = angular.module('apqsubscription', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
    .directive('tipapqsubscription', apqSubscriptionComponent)
    .factory('apqSubscriptionService', apqSubscriptionService.factory);

export default apqSubscriptionModule;