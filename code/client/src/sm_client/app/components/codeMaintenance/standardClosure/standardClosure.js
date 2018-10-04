// LINT_TAG B3643B667A924A9A8AA62D8CEEA73FF4FF65F5100FA2B3F6AB74079A424C82E8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import standardClosureComponent from './standardClosure.component';
import 'angular-sanitize';
import standardClosureService from './standardClosure.svc';
import standardClosureQuery from './standardClosureQuery/standardClosureQuery';
import standardClosureList from './standardClosureList/standardClosureList';
import standardClosureFormView from './standardClosureFormView/standardClosureFormView';
import standardClosureDomain from './standardClosure.domain';

import 'angular-ui-sortable';

let standardClosure = angular.module('standardclosure', [
    'ui.router',
    'ui.bootstrap',
    standardClosureQuery.name,
    standardClosureList.name,
    standardClosureFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standardclosure', {
                abstract: false,
                url: '/standardclosure',
                params: {
                    accessType: null,
                },
                template: '<standardclosure></standardclosure>'
            });
    })
.directive('standardclosure', standardClosureComponent)
.factory('standardclosuredomain', standardClosureDomain.factory)
.factory('standardclosureservice', standardClosureService.factory)
export default standardClosure;