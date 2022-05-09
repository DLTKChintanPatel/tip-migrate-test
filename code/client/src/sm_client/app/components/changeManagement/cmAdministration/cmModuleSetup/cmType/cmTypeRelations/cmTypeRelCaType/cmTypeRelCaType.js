// LINT_TAG 5C27076654DAEE3DAA9B3D7A8CE562CB8884A9CE6F265CE9347891CDF7FAD430
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmTypeRelCaTypeComponent from './cmTypeRelCaType.component';
import cmTypeRelCaTypeService from './cmTypeRelCaType.svc';

let cmTypeRelCaType = angular.module('cmTypeRelCaType', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cmtype.cmtyperelations.cmtyperelcatype', {
                url: '/cmtyperelcatype',
                template: '<cmtyperelcatype></cmtyperelcatype>'
            });
    })
    .directive('cmtyperelcatype', cmTypeRelCaTypeComponent)
    .factory('cmTypeRelCaTypeService', cmTypeRelCaTypeService.factory);

export default cmTypeRelCaType;
