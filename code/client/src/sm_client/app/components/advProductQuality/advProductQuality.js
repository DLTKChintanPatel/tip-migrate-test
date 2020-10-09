// LINT_TAG E1E55D5DFFF2FBBB535E247A9259CA441B5C33FC7C08EE584BF3C245E945EFE4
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
