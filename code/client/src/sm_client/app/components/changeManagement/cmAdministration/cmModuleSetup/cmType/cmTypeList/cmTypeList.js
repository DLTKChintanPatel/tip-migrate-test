// LINT_TAG 526F70A1068E2A2107E6B59652AED036540FB060723327135FAAFE92F5C4606D
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import cmTypeListComponent from './cmTypeList.component';
import cmTypeListService from './cmTypeList.svc';

let cmTypeList = angular.module('cmTypeList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.cmtype.cmtypelist', {
            "url":      '/cmtypelist',
            "template": '<cmtypelist></cmtypelist>'
        });
    })
    .directive('cmtypelist', cmTypeListComponent)
    .factory('cmTypeListService', cmTypeListService.factory);

export default cmTypeList;