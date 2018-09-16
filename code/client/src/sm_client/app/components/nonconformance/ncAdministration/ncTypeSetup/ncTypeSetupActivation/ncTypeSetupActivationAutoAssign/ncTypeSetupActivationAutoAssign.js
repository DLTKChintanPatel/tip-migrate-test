// LINT_TAG 2255542414DB83C8E791D5AEF44FDB8A3F3BDF85602D33BD35E9ACDD7AE8552F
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