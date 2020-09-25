// LINT_TAG A638CFC9CB543B8B1F63A1A15996FB51997D85D42E2C79AB9FA18EEFAF84D2D1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import apqSubscriptionComponent from './apqSubscription.component';
import apqSubscriptionService from './apqSubscription.svc';

let apqSubscriptionModule = angular.module('apqsubscription', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipapqsubscription', apqSubscriptionComponent)
    .factory('apqSubscriptionService', apqSubscriptionService.factory);

export default apqSubscriptionModule;