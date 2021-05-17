// LINT_TAG E16B0399CBB5D23D564C8737111505B0BC023AEAF2615F7AB8F6BB767856EE76
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeTypeListComponent from './fmeTypeList.component';
import fmeTypeListService from './fmeTypeList.svc';

let fmeTypeList = angular.module('fmeTypeList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetypelist', {
                "url":      '/fmetypelist',
                "template": '<fmetypelist></fmetypelist>'
            });
    })
    .directive('fmetypelist', fmeTypeListComponent)
    .factory('fmeTypeListService', fmeTypeListService.factory);

export default fmeTypeList;