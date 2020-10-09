// LINT_TAG 5A211C4A72A06883D54780657732D9BD1F5696E28255A7909FBB32B4A5C2A609
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import tipAdminUIDrawer from '../common/adminUiDrawer/adminUIDrawer';
import tipqaUi from '../common/tipqaui/tipqaUi';
import advProductQualityComponent from './advProductQuality.component';
import advProductQualityDomain from './advProductQuality.domain';
import advProductQualityService from './advProductQuality.svc';
import apqList from './apqList/apqList';
import apqIdentification from './apqIdentification/apqIdentification';
import apqClosure from './apqClosure/apqClosure';
import apqProcessing from './apqProcessing/apqProcessing';
import apqSubscription from './apqSubscription/apqSubscription';
import apqApprovals from './apqApprovals/apqApprovals';
import apqTaskPlan from './apqTaskPlan/apqTaskPlan';
import apqActionHistory from './apqActionHistory/apqActionHistory';
import ReassigneeFindForm from  '../common/reassigneeFindForm/reassigneeFindForm';

let advProductQuality = angular.module('app.advproductquality', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    tipAdminUIDrawer.name,
    tipqaUi.name,
    apqList.name,
    apqIdentification.name,
    apqClosure.name,
    apqProcessing.name,
    'apqsubscription',
    ReassigneeFindForm.name,
    apqApprovals.name,
    apqTaskPlan.name,
    apqActionHistory.name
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
    .directive('advproductquality', advProductQualityComponent)
    .factory('advProductQualityDomain', advProductQualityDomain.factory)
    .factory('advProductQualityService', advProductQualityService.factory);
export default advProductQuality;
