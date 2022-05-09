// LINT_TAG 193ED4E2962E957A1FF319472AA15C85136717D4CAD7B3FDBE7A42BFC056C3B4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import qualitativeIndicatorComponent from './qualitativeIndicator.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import qualitativeIndicatorService from './qualitativeIndicator.svc';
import qualitativeIndicatorQuery from './qualitativeIndicatorQuery/qualitativeIndicatorQuery';
import qualitativeIndicatorList from './qualitativeIndicatorList/qualitativeIndicatorList';
import qualitativeIndicatorFormView from './qualitativeIndicatorFormView/qualitativeIndicatorFormView';
import qualitativeIndicatorDomain from './qualitativeIndicator.domain';

import 'angular-ui-sortable';

let qualitativeIndicator = angular.module('qualitativeindicator', [
    'ui.router',
    'ui.bootstrap',
    qualitativeIndicatorQuery.name,
    qualitativeIndicatorList.name,
    qualitativeIndicatorFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.qualitativeindicator', {
                "abstract": false,
                "url":      '/qualitativeindicator',
                "params":   {
                    "accessType": null,
                },
                "template": '<qualitativeindicator></qualitativeindicator>'
            });
    })
    .directive('qualitativeindicator', qualitativeIndicatorComponent)
    .factory('qualitativeindicatordomain', qualitativeIndicatorDomain.factory)
    .factory('qualitativeindicatorservice', qualitativeIndicatorService.factory);
export default qualitativeIndicator;