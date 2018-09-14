// LINT_TAG FE758BFF67F50A8C7FED7727E0FFF10A83C8E38A07C310ECDDFA9AE591627458
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupActivationAutoAssignComponent from './ncTypeSetupActivationAutoAssign.component';
import ncTypeSetupActivationAutoAssignService from './ncTypeSetupActivationAutoAssign.svc';
import loginidfindform from '../../../../../common/loginIdFindForm/loginIdFindForm';
import commodityfindform from '../../../../../common/commodityFindForm/commodityFindForm';
import partnumberfindform from '../../../../../common/partNumberFindForm/partNumberFindForm';
import reassigneefindform from '../../../../../common/reassigneeFindForm/reassigneeFindForm';

let nctypesetupactivationautoassign = angular.module( 'nctypesetupactivationautoassign', [
    'ui.router',
    'ui.bootstrap',
    'loginidfindform',
    'commodityfindform',
    'partnumberfindform',
    'reassigneefindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupactivation.autoassign', {
                //"abstract": true,
                "url":      '/autoassign',
                "template": '<nctypesetupactivationautoassign></nctypesetupactivationautoassign>'
            } );
    } )
    .directive( 'nctypesetupactivationautoassign', ncTypeSetupActivationAutoAssignComponent )
    .factory( 'ncTypeSetupActivationAutoAssignService', ncTypeSetupActivationAutoAssignService.factory );
export default nctypesetupactivationautoassign;