// LINT_TAG 8110A44766730D4F092457B5A899765AAD83997736D9961B6349FECB8972ADF9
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
    apqApprovals.name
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
