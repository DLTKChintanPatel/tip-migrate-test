// LINT_TAG 682FDF54A0143B6C80F4A1F05150301A7971040D11A251452BD1CBC759930916
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
