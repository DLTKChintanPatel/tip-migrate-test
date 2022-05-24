// LINT_TAG 5C744DE94A40B56C6D4AC5A6B9D372970515FF076B726D63E2289334401A98E6
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeTypeRelCaTypeComponent from './fmeTypeRelCaType.component';
import fmeTypeRelCaTypeService from './fmeTypeRelCaType.svc';
import locationFindFormModule from '../../../../../../common/locationFindForm/locationFindForm';
import reassigneeFindFormModule from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let fmeTypeRelCaType = angular.module('fmeTypeRelCaType', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindFormModule.name,
    reassigneeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetyperelations.fmetyperelcatype', {
                "url":      '/fmetyperelcatype',
                "template": '<fmetyperelcatype></fmetyperelcatype>'
            });
    })
    .directive('fmetyperelcatype', fmeTypeRelCaTypeComponent)
    .factory('fmeTypeRelCaTypeService', fmeTypeRelCaTypeService.factory);

export default fmeTypeRelCaType;
