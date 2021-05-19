// LINT_TAG 682FDF54A0143B6C80F4A1F05150301A7971040D11A251452BD1CBC759930916
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeRelFactoryCodeComponent from './rskTypeRelFactoryCode.component';
import rskTypeRelFactoryCodeService from './rskTypeRelFactoryCode.svc';
import factoryFindFormModule from '../../../../../../common/factoryFindForm/factoryFindForm';

let rskTypeRelFactoryCode = angular.module('rskTypeRelFactoryCode', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        factoryFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelfactorycode', {
                url: '/rsktyperelfactorycode',
                template: '<rsktyperelfactorycode></rsktyperelfactorycode>'
            });
    })
    .directive('rsktyperelfactorycode', rskTypeRelFactoryCodeComponent)
    .factory('rskTypeRelFactoryCodeService', rskTypeRelFactoryCodeService.factory);

export default rskTypeRelFactoryCode;
