// LINT_TAG 628E901D76E41F46AE1B3D0F14A8D2C9591DBFF107F7E35BB31DCFD69D52F2C0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeRelDefectLocationComponent from './rskTypeRelDefectLocation.component';
import rskTypeRelDefectLocationService from './rskTypeRelDefectLocation.svc';
import defectLocationFindFormModule from '../../../../../../common/defectLocationFindForm/defectLocationFindForm';

let rskTypeRelDefectLocation = angular.module('rskTypeRelDefectLocation', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        defectLocationFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktypereldefectlocation', {
                url: '/rsktypereldefectlocation',
                template: '<rsktypereldefectlocation></rsktypereldefectlocation>'
            });
    })
    .directive('rsktypereldefectlocation', rskTypeRelDefectLocationComponent)
    .factory('rskTypeRelDefectLocationService', rskTypeRelDefectLocationService.factory);

export default rskTypeRelDefectLocation;
