// LINT_TAG 2CFA339A4BE6323E0B10984D8B7F819E8F18F2E9C55CE24D02D345C6DED4182A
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

let advProductQuality = angular.module('app.advproductquality', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    tipAdminUIDrawer.name,
    tipqaUi.name,
    apqList.name,
    apqIdentification.name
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