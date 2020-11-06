// LINT_TAG 34422047EE7B28F49FE9FFA6F4F281254D3E09822ECDAEF1EBA5865C208D124B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ipSkipLotComponent from './ipSkipLot.component';
import 'angular-sanitize';
import ipSkipLotService from './ipSkipLot.svc';
import ipSkipLotDomain from './ipSkipLot.domain';
import ipSkipLotQuery from './ipSkipLotQuery/ipSkipLotQuery';
import ipSkipLotList from './ipSkipLotList/ipSkipLotList';
import ipSkipLotFormView from './ipSkipLotFormView/ipSkipLotFormView';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import OperationCodeFindForm from '../../common/operationFindForm/operationFindForm';
import PartGroupFindForm from '../../common/partGroupFindForm/partGroupFindForm';

import 'angular-ui-sortable';

let ipSkipLot = angular.module('ipSkipLot', [
    'ui.router',
    'ui.bootstrap',
    ipSkipLotQuery.name,
    ipSkipLotList.name,
    ipSkipLotFormView.name,
    PartNumberFindForm.name,
    OperationCodeFindForm.name,
    PartGroupFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipskiplot', {
                "abstract": true,
                "url":      '/ipskiplot',
                "template": '<ipskiplot></ipskiplot>'
            });
    })
    .directive('ipskiplot', ipSkipLotComponent)
    .factory('ipSkipLotDomain', ipSkipLotDomain.factory)
    .factory('ipSkipLotService', ipSkipLotService.factory);
export default ipSkipLot;
