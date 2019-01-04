// LINT_TAG F6C7C54BB8A4B17A42863EF3A51A9FECA715C3BA8C96EA9B8C948675391E91C6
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

let dmescalationresult = angular.module( 'dmescalationresult', [
    'ui.router',
    'ui.bootstrap',
    'infodrilldownform', dmTypeFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmescalation.dmescalationresult', {
                //"abstract": true,
                "url":      '/dmescalationresult',
                "template": '<dmescalationresult></dmescalationresult>'
            } );
    } )
    .directive( 'dmescalationresult', dmEscalationResultComponent )
    .factory( 'dmEscalationResultService', dmEscalationResultService.factory );
export default dmescalationresult;