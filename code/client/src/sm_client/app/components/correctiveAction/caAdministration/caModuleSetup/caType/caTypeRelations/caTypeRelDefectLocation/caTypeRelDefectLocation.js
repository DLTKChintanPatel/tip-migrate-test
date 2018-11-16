// LINT_TAG 797874358CCFED4A0F0640A381D9A83609409D022ECB7F04B1BBA7A219E627C7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeRelDefectLocationComponent from './caTypeRelDefectLocation.component';
import caTypeRelDefectLocationService from './caTypeRelDefectLocation.svc';
import defectLocationFindFormModule from '../../../../../../common/defectLocationFindForm/defectLocationFindForm';

let caTypeRelDefectLocation = angular.module('caTypeRelDefectLocation', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        defectLocationFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catyperelations.catypereldefectlocation', {
                url: '/catypereldefectlocation',
                template: '<catypereldefectlocation></catypereldefectlocation>'
            });
    })
    .directive('catypereldefectlocation', caTypeRelDefectLocationComponent)
    .factory('caTypeRelDefectLocationService', caTypeRelDefectLocationService.factory);

export default caTypeRelDefectLocation;
