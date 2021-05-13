// LINT_TAG CB18FADD79E7D4A07B9995A7B53775BBE31C099D74AD6D89AE801E7ABC1FC65F
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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
            .state('app.fmetype.fmetyperelations.fmetyperelprocessreport', {
                "url":      '/fmetyperelprocessreport',
                "template": '<fmetyperelprocessreport></fmetyperelprocessreport>'
            });
    })
    .directive('fmetyperelprocessreport', fmeTypeRelCaTypeComponent)
    .factory('fmeTypeRelCaTypeService', fmeTypeRelCaTypeService.factory);

export default fmeTypeRelCaType;
