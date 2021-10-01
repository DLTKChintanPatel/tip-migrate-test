// LINT_TAG D6B34B832E550CB2704DCA69643FC51A1E469A6EBA58D861750E4B97A3A07058
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import cmSubscriptionComponent from './cmSubscription.component';
import cmSubscriptionService from './cmSubscription.svc';

let cmSubscriptionModule = angular.module('cmsubscription', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
    .directive('tipcmsubscription', cmSubscriptionComponent)
    .factory('cmSubscriptionService', cmSubscriptionService.factory);

export default cmSubscriptionModule;