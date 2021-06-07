// LINT_TAG E64738F3A7E92153658B0901983A049A4D18541C95296C0E8221B44AE0CA0A50
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import bubbleComponent from './bubble.component';
import BubbleService from './bubble.svc';
import BubbleDomain from './bubble.domain';

let bubbleModule = angular.module('bubble', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.bubble', {
                "url":      '/bubble',
                "template": '<bubble></bubble>'
            });
    })
    .directive('bubble', bubbleComponent)
    .factory('BubbleService', BubbleService.factory)
    .factory('BubbleDomain', BubbleDomain.factory);

export default bubbleModule;
