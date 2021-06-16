// LINT_TAG 8ED8A0541F9B83DC7BA04FB6FF29B584B29DC27A2CD0F37340DC9D111213F84B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import rskSubscriptionComponent from './rskSubscription.component';
import rskSubscriptionService from './rskSubscription.svc';

let rskSubscriptionModule = angular.module('rsksubscription', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
    .directive('tiprsksubscription', rskSubscriptionComponent)
    .factory('rskSubscriptionService', rskSubscriptionService.factory);

export default rskSubscriptionModule;