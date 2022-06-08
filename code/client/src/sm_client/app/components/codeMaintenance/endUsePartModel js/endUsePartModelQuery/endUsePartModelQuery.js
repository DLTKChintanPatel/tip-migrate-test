// LINT_TAG 764A44947F8E927127F545CAAFF8A877ADD6476BFBFEFB0D000D2D53EB940907
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import endUsePartModelQueryComponent from './endUsePartModelQuery.component';
import endUsePartModelQueryService from './endUsePartModelQuery.svc';

let endUsePartModelQuery = angular.module('endUsePartModelQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.endusepartmodel.endusepartmodelquery', {
                "url":      '/endusepartmodelquery',
                "template": '<endusepartmodelquery></endusepartmodelquery>'
            });
    })
    .directive('endusepartmodelquery', endUsePartModelQueryComponent)
    .factory('endUsePartModelQueryService', endUsePartModelQueryService.factory);

export default endUsePartModelQuery;