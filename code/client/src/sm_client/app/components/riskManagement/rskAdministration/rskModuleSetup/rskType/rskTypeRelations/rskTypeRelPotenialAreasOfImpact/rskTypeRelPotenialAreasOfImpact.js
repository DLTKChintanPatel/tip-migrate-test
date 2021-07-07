// LINT_TAG E623CB446F5BB1DAAE3ACA68AD1E4A38A72E1F2D0ED4113686EAB9BF21D09C81
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeRelPotenialAreasOfImpactComponent from './rskTypeRelPotenialAreasOfImpact.component';
import rskTypeRelPotentialAreasOfImpactService from './rskTypeRelPotenialAreasOfImpact.svc';
import causeCodeFindFormModule from '../../../../../../common/causeCodeFindForm/causeCodeFindForm';

let rskTypeRelPotenialAreasOfImpact = angular.module('rskTypeRelPotenialAreasOfImpact', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    causeCodeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelpotentialareasofimpact', {
                "url":      '/rsktyperelpotentialareasofimpact',
                "template": '<rsktyperelpotentialareasofimpact></rsktyperelpotentialareasofimpact>'
            });
    })
    .directive('rsktyperelpotentialareasofimpact', rskTypeRelPotenialAreasOfImpactComponent)
    .factory('rskTypeRelPotentialAreasOfImpactService', rskTypeRelPotentialAreasOfImpactService.factory);
export default rskTypeRelPotenialAreasOfImpact;
