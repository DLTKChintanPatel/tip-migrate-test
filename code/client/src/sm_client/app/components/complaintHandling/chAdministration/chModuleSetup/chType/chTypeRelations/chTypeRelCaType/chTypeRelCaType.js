// LINT_TAG 5C27076654DAEE3DAA9B3D7A8CE562CB8884A9CE6F265CE9347891CDF7FAD430
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chTypeRelCaTypeComponent from './chTypeRelCaType.component';
import chTypeRelCaTypeService from './chTypeRelCaType.svc';

let chTypeRelCaType = angular.module('chTypeRelCaType', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtyperelations.chtyperelcatype', {
                url: '/chtyperelcatype',
                template: '<chtyperelcatype></chtyperelcatype>'
            });
    })
    .directive('chtyperelcatype', chTypeRelCaTypeComponent)
    .factory('chTypeRelCaTypeService', chTypeRelCaTypeService.factory);

export default chTypeRelCaType;
