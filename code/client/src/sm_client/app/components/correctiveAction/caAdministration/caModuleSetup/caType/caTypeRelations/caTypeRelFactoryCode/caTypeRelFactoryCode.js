// LINT_TAG 4DF0AAD1ED591CAD8BC17BC32B29D510B3F2154C2735B6998C7541A9022A3A36
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeRelFactoryCodeComponent from './caTypeRelFactoryCode.component';
import caTypeRelFactoryCodeService from './caTypeRelFactoryCode.svc';
import factoryFindFormModule from '../../../../../../common/factoryFindForm/factoryFindForm';

let caTypeRelFactoryCode = angular.module('caTypeRelFactoryCode', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        factoryFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catyperelations.catyperelfactorycode', {
                url: '/catyperelfactorycode',
                template: '<catyperelfactorycode></catyperelfactorycode>'
            });
    })
    .directive('catyperelfactorycode', caTypeRelFactoryCodeComponent)
    .factory('caTypeRelFactoryCodeService', caTypeRelFactoryCodeService.factory);

export default caTypeRelFactoryCode;
