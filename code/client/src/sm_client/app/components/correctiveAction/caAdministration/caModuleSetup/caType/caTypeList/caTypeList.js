// LINT_TAG 2A3D2E1BE3F2772F7E637D8572272B18B1407E20988F79F79E07F57C9290186E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import caTypeListComponent from './caTypeList.component';
import caTypeListService from './caTypeList.svc';

let caTypeList = angular.module('caTypeList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catypelist', {
                url: '/catypelist',
                template: '<catypelist></catypelist>'
            });
    })
    .directive('catypelist', caTypeListComponent)
    .factory('caTypeListService', caTypeListService.factory);

export default caTypeList;