// LINT_TAG DBACFC2057B7AD6EB8CA34F2AF4F2E28D19F7975A6BACB06F630B96BBD8F29C6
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
