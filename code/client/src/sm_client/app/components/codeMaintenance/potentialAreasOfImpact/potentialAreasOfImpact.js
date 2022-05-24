// LINT_TAG D481EAAC0E98BC0669FA3C47D5EC3FE9989B38B2D2112A5012027A2AFE4AF169
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import potentialAreasOfImpactService from './potentialAreasOfImpact.svc';
import potentialAreasOfImpactDomain from './potentialAreasOfImpact.domain';
import potentialAreasOfImpactComponent from './potentialAreasOfImpact.component';
import potentialAreasOfImpactList from './potentialAreasOfImpactList/potentialAreasOfImpactList';
import potentialAreasOfImpactQuery from './potentialAreasOfImpactQuery/potentialAreasOfImpactQuery';
import potentialAreasOfImpactFormView from './potentialAreasOfImpactFormView/potentialAreasOfImpactFormView';
import messageDialogboxService from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let potentialAreasOfImpact = angular.module('app.codemaintenance.potentialAreasOfImpact', [
    'ui.router',
    'ui.bootstrap',
    potentialAreasOfImpactQuery.name,
    potentialAreasOfImpactList.name,
    potentialAreasOfImpactFormView.name,
    messageDialogboxService.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.potentialareasofimpact', {
                "abstract": true,
                "url":      '/potentialareasofimpact',
                "template": '<potentialareasofimpact></potentialareasofimpact>',
                "params":   {
                    "accessType": null,
                    "module":     null
                }
            });
    })
    .directive('potentialareasofimpact', potentialAreasOfImpactComponent)
    .factory('potentialAreasOfImpactDomain', potentialAreasOfImpactDomain.factory)
    .factory('potentialAreasOfImpactService', potentialAreasOfImpactService.factory);

export default potentialAreasOfImpact;