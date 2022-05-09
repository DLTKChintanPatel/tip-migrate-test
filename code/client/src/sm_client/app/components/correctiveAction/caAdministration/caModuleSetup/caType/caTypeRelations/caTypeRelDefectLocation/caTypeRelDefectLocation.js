// LINT_TAG 628E901D76E41F46AE1B3D0F14A8D2C9591DBFF107F7E35BB31DCFD69D52F2C0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
