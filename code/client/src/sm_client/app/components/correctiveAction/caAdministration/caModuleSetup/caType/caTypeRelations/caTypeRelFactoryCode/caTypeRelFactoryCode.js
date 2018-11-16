// LINT_TAG FEEB8A4DF030FBA4D94F0CA42302C9C8117D78CFE472AA82B71BB691BCB43D1C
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
