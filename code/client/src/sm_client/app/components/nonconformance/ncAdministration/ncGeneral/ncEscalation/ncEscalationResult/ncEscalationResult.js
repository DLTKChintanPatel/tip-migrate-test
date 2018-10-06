// LINT_TAG 97FA0752C4B9270843F392AF95EE6327B0B6CD7806053D22B234DE62640529A0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncEscalationResultComponent from './ncEscalationResult.component';
import ncEscalationResultService from './ncEscalationResult.svc';
import infoDrilldownForm from '../../../../../common/infoDrilldownForm/infoDrilldownForm';

let ncescalationresult = angular.module( 'ncescalationresult', [
    'ui.router',
    'ui.bootstrap',
    'infodrilldownform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncescalation.ncescalationresult', {
                //"abstract": true,
                "url":      '/ncescalationresult',
                "template": '<ncescalationresult></ncescalationresult>'
            } );
    } )
    .directive( 'ncescalationresult', ncEscalationResultComponent )
    .factory( 'ncEscalationResultService', ncEscalationResultService.factory );
export default ncescalationresult;