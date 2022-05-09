// LINT_TAG 4D444745F263F7EAEA2265C5C7F073E660085DB8DC65269C09A88BCB1010F02E
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import potentialAreasOfImpactQueryComponent from './potentialAreasOfImpactQuery.component';
import potentialAreasOfImpactQueryService from './potentialAreasOfImpactQuery.svc';

let potentialAreasOfImpactQuery = angular.module('potentialAreasOfImpactQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.potentialareasofimpact.potentialareasofimpactquery', {
                "url":      '/potentialareasofimpactquery',
                "template": '<potentialareasofimpactquery></potentialareasofimpactquery>'
            });
    })
    .directive('potentialareasofimpactquery', potentialAreasOfImpactQueryComponent)
    .factory('potentialAreasOfImpactQueryService', potentialAreasOfImpactQueryService.factory);

export default potentialAreasOfImpactQuery;