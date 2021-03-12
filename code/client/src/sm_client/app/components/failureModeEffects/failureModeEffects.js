// LINT_TAG 87FAAD20994AF6CC89027D8DA0492C9F3A1EA65D1FAC0621D14D75488660E649
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import tipAdminUIDrawer from '../common/adminUiDrawer/adminUIDrawer';
import tipqaUi from '../common/tipqaui/tipqaUi';
import failureModeEffectsComponent from './failureModeEffects.component';
import failureModeEffectsDomain from './failureModeEffects.domain';
import failureModeEffectsService from './failureModeEffects.svc';
import fmeList from './fmeList/fmeList';
import fmeIdentification from './fmeIdentification/fmeIdentification';
import fmeClosure from './fmeClosure/fmeClosure';
import fmeProcessing from './fmeProcessing/fmeProcessing';
import fmeSubscription from './fmeSubscription/fmeSubscription';
import fmeApprovals from './fmeApprovals/fmeApprovals';
import fmeTaskPlan from './fmeTaskPlan/fmeTaskPlan';
import fmeActionHistory from './fmeActionHistory/fmeActionHistory';
import ReassigneeFindForm from  '../common/reassigneeFindForm/reassigneeFindForm';

let failureModeEffects = angular.module('app.advproductquality', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    tipAdminUIDrawer.name,
    tipqaUi.name,
    fmeList.name,
    fmeIdentification.name,
    fmeClosure.name,
    fmeProcessing.name,
    'fmesubscription',
    ReassigneeFindForm.name,
    fmeApprovals.name,
    fmeTaskPlan.name,
    fmeActionHistory.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.advproductquality', {
                "abstract": true,
                "url":      '/advproductquality',
                "template": '<advproductquality></advproductquality>'
            });
    })
    .directive('advproductquality', failureModeEffectsComponent)
    .factory('failureModeEffectsDomain', failureModeEffectsDomain.factory)
    .factory('failureModeEffectsService', failureModeEffectsService.factory);
export default failureModeEffects;
