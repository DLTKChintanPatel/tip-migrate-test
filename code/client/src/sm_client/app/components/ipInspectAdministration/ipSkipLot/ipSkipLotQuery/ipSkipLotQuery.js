// LINT_TAG 8FC1DC67803559C7B2A118CB9B22935D2A30D28A437765D65B35078A6FBAA74A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import ipSkipLotQueryComponent from './ipSkipLotQuery.component';
import ipSkipLotQueryService from './ipSkipLotQuery.svc';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import OperationCodeFindForm from '../../../common/operationFindForm/operationFindForm';
import PartGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';

let ipSkipLotQuery = angular.module('ipSkipLotQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    PartNumberFindForm.name,
    OperationCodeFindForm.name,
    PartGroupFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipskiplot.ipskiplotquery', {
                "url":      '/ipskiplotquery',
                "template": '<ipskiplotquery></ipskiplotquery>'
            });
    })
    .directive('ipskiplotquery', ipSkipLotQueryComponent)
    .factory('ipSkipLotQueryService', ipSkipLotQueryService.factory);

export default ipSkipLotQuery;
