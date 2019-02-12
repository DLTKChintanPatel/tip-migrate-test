// LINT_TAG 1BA4C62EB858880AB86415D7815835B073BDBB6DA947A07AD8A2503C402BF8CA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmEscalationResultComponent from './dmEscalationResult.component';
import dmEscalationResultService from './dmEscalationResult.svc';
import Loginidfindform from '../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import dmTypeFindForm from '../../../common/dmTypeFindForm/dmTypeFindForm';

let dmescalationresult = angular.module('dmescalationresult', [
        'ui.router',
        'ui.bootstrap',
        'infodrilldownform', dmTypeFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmescalation.dmescalationresult', {
                //"abstract": true,
                "url": '/dmescalationresult',
                "template": '<dmescalationresult></dmescalationresult>'
            });
    })
    .directive('dmescalationresult', dmEscalationResultComponent)
    .factory('dmEscalationResultService', dmEscalationResultService.factory);
export default dmescalationresult;
