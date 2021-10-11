// LINT_TAG 4567450DAC2C2F01CD1C44A16872C771320864447EDCCB6290A139E07BB59B1A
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
    .config(($stateProvider, $urlRouterProvider)=>{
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