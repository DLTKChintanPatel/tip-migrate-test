// LINT_TAG 9694BA5D80D5323BF9AF00FF5497A5B08A710FFB25E2CB5C94D06DD04E1E5C9D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import endUsePartModelListComponent from './endUsePartModelList.component';
import endUsePartModelListService from './endUsePartModelList.svc';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';

let endUsePartModelList = angular.module('endUsePartModelList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.endusepartmodel.endusepartmodellist', {
                "url":      '/endusepartmodellist',
                "template": '<endusepartmodellist></endusepartmodellist>'
            });
    })
    .directive('endusepartmodellist', endUsePartModelListComponent)
    .factory('endUsePartModelListService', endUsePartModelListService.factory);

export default endUsePartModelList;