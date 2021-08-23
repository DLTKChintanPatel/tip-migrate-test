// LINT_TAG 6E6CC124DC85D1E6396BBDD9446375F5B5322B49EB8642989BAF9C14447DB916
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import cmTypeActivationComponent from './cmTypeActivation.component';
import cmTypeActivationService from './cmTypeActivation.svc';

let cmTypeActivation = angular.module('cmTypeActivation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.cmtype.cmtypeactivation', {
            "url":      '/cmtypeactivation',
            "template": '<cmtypeactivation></cmtypeactivation>'
        });
    })
    .directive('cmtypeactivation', cmTypeActivationComponent)
    .factory('cmTypeActivationService', cmTypeActivationService.factory);

export default cmTypeActivation;