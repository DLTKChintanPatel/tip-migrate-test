// LINT_TAG 30C92B3D7DC1066EB56CB699C25FDAFBEF8918CB292DFBD33B2D60D666E2B6A5
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import potentialAreasOfImpactFormViewComponent from './potentialAreasOfImpactFormView.component';
import potentialAreasOfImpactFormViewService from './potentialAreasOfImpactFormView.svc';

let potentialAreasOfImpactFormView = angular.module('potentialAreasOfImpactFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.potentialareasofimpact.potentialareasofimpactformview', {
                "url":      '/potentialareasofimpactformview',
                "template": '<potentialareasofimpactformview></potentialareasofimpactformview>'
            });
    })
    .directive('potentialareasofimpactformview', potentialAreasOfImpactFormViewComponent)
    .factory('potentialAreasOfImpactFormViewService', potentialAreasOfImpactFormViewService.factory);

export default potentialAreasOfImpactFormView;