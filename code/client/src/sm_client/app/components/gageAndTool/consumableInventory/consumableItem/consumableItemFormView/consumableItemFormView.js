// LINT_TAG 475C46E8CC29ED6B263A6CD17145F1BFA553C5B31F8554F2ECD2F00B6CC173AF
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
                "template": '<consumableitemformview></consumableitemformview>'
            });
    })
    .directive('consumableitemformview', consumableItemFormViewComponent)
    .factory('consumableItemFormViewService', consumableItemFormViewService.factory);

export default consumableItemFormView;