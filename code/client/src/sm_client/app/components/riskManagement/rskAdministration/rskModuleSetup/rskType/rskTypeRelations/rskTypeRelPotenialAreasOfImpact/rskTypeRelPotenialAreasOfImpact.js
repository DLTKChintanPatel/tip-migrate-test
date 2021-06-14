// LINT_TAG 52D903835EC38970652FFA65B4C1707C417C7AA040A19077FFF13F9F07D51DAE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeRelPotenialAreasOfImpactComponent from './rskTypeRelPotenialAreasOfImpact.component';
import rskTypeRelPotenialAreasOfImpactService from './rskTypeRelPotenialAreasOfImpact.svc';
import causeCodeFindFormModule from '../../../../../../common/causeCodeFindForm/causeCodeFindForm';

let rskTypeRelPotenialAreasOfImpact = angular.module('rskTypeRelPotenialAreasOfImpact', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        causeCodeFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelpotentialareasofimpact', {
                url: '/rsktyperelpotentialareasofimpact',
                template: '<rsktyperelpotentialareasofimpact></rsktyperelpotentialareasofimpact>'
            });
    })
    .directive('rsktyperelpotentialareasofimpact', rskTypeRelPotenialAreasOfImpactComponent)
    .factory('rskTypeRelPotenialAreasOfImpactService', rskTypeRelPotenialAreasOfImpactService.factory);

export default rskTypeRelPotenialAreasOfImpact;
