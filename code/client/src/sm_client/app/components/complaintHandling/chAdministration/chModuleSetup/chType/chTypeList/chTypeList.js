// LINT_TAG 554E4415D1306F15F2A60A62AA3A87D4527EEB29BC0CAD534721A55334ED0A79
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import chTypeListComponent from './chTypeList.component';
import chTypeListService from './chTypeList.svc';

let chTypeList = angular.module('chTypeList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtypelist', {
                url: '/chtypelist',
                template: '<chtypelist></chtypelist>'
            });
    })
    .directive('chtypelist', chTypeListComponent)
    .factory('chTypeListService', chTypeListService.factory);

export default chTypeList;