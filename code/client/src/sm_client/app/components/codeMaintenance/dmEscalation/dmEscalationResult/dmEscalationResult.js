// LINT_TAG 2A68E77975B7344632B0AE585AD35DEC471F85E47B3C0C1670A8ADDD80AC135F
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
import reassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';

let dmescalationresult = angular.module('dmescalationresult', [
        'ui.router',
        'ui.bootstrap',
        'infodrilldownform', dmTypeFindForm.name, reassigneeFindForm.name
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
