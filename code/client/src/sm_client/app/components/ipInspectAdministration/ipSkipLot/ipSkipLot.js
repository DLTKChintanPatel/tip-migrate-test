// LINT_TAG AC759ECEB555463EDD8A5C45D7383D760D69EA382198F6965CE1EF199C8177A0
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

import 'angular-ui-sortable';

let ipSkipLot = angular.module('ipSkipLot', [
    'ui.router',
    'ui.bootstrap',
    ipSkipLotQuery.name,
    ipSkipLotList.name,
    ipSkipLotFormView.name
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
