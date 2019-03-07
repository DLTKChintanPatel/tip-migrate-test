// LINT_TAG C6D4D4E7722F7082DA31B1B31915B00D4E8940BE613BB1103D4DD695E97735B9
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
