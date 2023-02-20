// LINT_TAG DFA1FAE9F5D1AB8552BA9A342731B2F11DDBBAC03D2CFE84467A83F72982A6C1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import tipAdminUIDrawer from '../common/adminUiDrawer/adminUiDrawer';
import tipqaUi from '../common/tipqaui/tipqaUi';
import failureModeEffectsComponent from './failureModeEffects.component';
import failureModeEffectsDomain from './failureModeEffects.domainJS';
import failureModeEffectsService from './failureModeEffects.svc';
// import fmeList from './fmeList/fmeList';
import fmeIdentification from './fmeIdentification/fmeIdentification';
import fmeClosure from './fmeClosure/fmeClosure';
import fmeProcessing from './fmeProcessing/fmeProcessing';
import fmeSubscription from './fmeSubscription/fmeSubscription';
import fmeApprovals from './fmeApprovals/fmeApprovals';
import fmeTaskPlan from './fmeTaskPlan/fmeTaskPlan';
import fmeActionHistory from './fmeActionHistory/fmeActionHistory';
import ReassigneeFindForm from  '../common/reassigneeFindForm/reassigneeFindForm';

let failureModeEffects = angular.module('app.failuremodeeffects', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    tipAdminUIDrawer.name,
    tipqaUi.name,
    // fmeList.name,
    fmeIdentification.name,
    fmeClosure.name,
    fmeProcessing.name,
    fmeSubscription.name,
    ReassigneeFindForm.name,
    fmeApprovals.name,
    fmeTaskPlan.name,
    fmeActionHistory.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.failuremodeeffects', {
                "abstract": true,
                "url":      '/failuremodeeffects',
                "template": '<failuremodeeffects></failuremodeeffects>'
            });
    })
    .directive('failuremodeeffects', failureModeEffectsComponent)
    .factory('failureModeEffectsDomain', failureModeEffectsDomain.factory)
    .factory('failureModeEffectsService', failureModeEffectsService.factory);
export default failureModeEffects;
