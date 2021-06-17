// LINT_TAG A550F7457A542B2D6E0D8FE2BF91C46069D5B47C7A6C634F16FB809EA102F36B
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