// LINT_TAG 3047866888D61CF2050B7AAECD290C11126DB46035F6BD737258CEF1FB1AFFBE
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import consumableItemFormViewComponent from './consumableItemFormView.component';
import consumableItemFormViewService from './consumableItemFormView.svc';
import manufacturerFindForm from '../../../../common/manufacturerFindForm/manufacturerFindForm';

let consumableItemFormView = angular.module('consumableItemFormView', [
    'ui.router',
    'ui.bootstrap',
    manufacturerFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.consumableitem.consumableitemformview', {
                "url":      '/consumableitemformview',
                "template": '<consumableitemformview></binlocationformview>'
            });
    })
    .directive('consumableitemformview', consumableItemFormViewComponent)
    .factory('consumableItemFormViewService', consumableItemFormViewService.factory);

export default consumableItemFormView;