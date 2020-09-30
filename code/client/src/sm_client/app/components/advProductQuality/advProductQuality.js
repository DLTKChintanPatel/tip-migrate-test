// LINT_TAG 1040F53D11E853B1E3216D68CEC2063A38AE16A1A6D528E1CA234ADEA179243B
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
import apqTaskPlan from './apqTaskPlan/apqTaskPlan';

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
    apqTaskPlan.name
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