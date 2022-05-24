// LINT_TAG 152ED60BAA0823F58EB0E634A4F1644E041C728486F23EB8B9E79CA1C5DAD555
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskTypeRelPotentialAreasOfImpactComponent from './rskTypeRelPotentialAreasOfImpact.component';
import rskTypeRelPotentialAreasOfImpactService from './rskTypeRelPotentialAreasOfImpact.svc';
import potentialAreasOfImpactFindForm from '../../../../../../common/potentialAreasOfImpactFindForm/potentialAreasOfImpactFindForm';

let rskTypeRelPotentialAreasOfImpact = angular.module('rskTypeRelPotentialAreasOfImpact', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    potentialAreasOfImpactFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelpotentialareasofimpact', {
                "url":      '/rsktyperelpotentialareasofimpact',
                "template": '<rsktyperelpotentialareasofimpact></rsktyperelpotentialareasofimpact>'
            });
    })
    .directive('rsktyperelpotentialareasofimpact', rskTypeRelPotentialAreasOfImpactComponent)
    .factory('rskTypeRelPotentialAreasOfImpactService', rskTypeRelPotentialAreasOfImpactService.factory);
export default rskTypeRelPotentialAreasOfImpact;
