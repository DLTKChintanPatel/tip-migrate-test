// LINT_TAG AF355547306C21D2E341C71F28204D0E1A55F32F301650DACE39F4C5C40ADBE7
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
