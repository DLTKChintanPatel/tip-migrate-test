// LINT_TAG E58B3EA3BABD64473B98FB5F3C27BB730BCB801CAE00CF349611AFFE3E129896
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import apqTypeListComponent from './apqTypeList.component';
import apqTypeListService from './apqTypeList.svc';

let apqTypeList = angular.module('apqTypeList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype.apqtypelist', {
                "url":      '/apqtypelist',
                "template": '<apqtypelist></apqtypelist>'
            });
    })
    .directive('apqtypelist', apqTypeListComponent)
    .factory('apqTypeListService', apqTypeListService.factory);

export default apqTypeList;