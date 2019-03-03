// LINT_TAG 2DA5ECD31BE4A8B5DF8C394E490D7108D78ED5F7452B0065CDAC533B7730AEE9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import transferInComponent from './transferIn.component';
import transferInService from './transferIn.svc';
import stockRoomLocFindForm from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm';
let transferIn = angular.module('transactionintransferIn', [
        'ui.router', 'dx', 'ngSanitize', 'app.common',
        stockRoomLocFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtcheckintransaction.transactionintransferin', {
                url: '/transactionintransferin',
                template: '<transactionintransferin></transactionintransferin>'
            });
    })
    .directive('transactionintransferin', transferInComponent)
    .factory('gtInTransferInService', transferInService.factory);

export default transferIn;
