'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskTypeRelCaTypeComponent from './rskTypeRelCaType.component';
import rskTypeRelCaTypeService from './rskTypeRelCaType.svc';
import locationFindFormModule from '../../../../../../common/locationFindForm/locationFindForm';
import reassigneeFindFormModule from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let rskTypeRelCaType = angular.module('rskTypeRelCaType', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindFormModule.name,
    reassigneeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelcatype', {
                "url":      '/rsktyperelcatype',
                "template": '<rsktyperelcatype></rsktyperelcatype>'
            });
    })
    .directive('rsktyperelcatype', rskTypeRelCaTypeComponent)
    .factory('rskTypeRelCaTypeService', rskTypeRelCaTypeService.factory);

export default rskTypeRelCaType;
