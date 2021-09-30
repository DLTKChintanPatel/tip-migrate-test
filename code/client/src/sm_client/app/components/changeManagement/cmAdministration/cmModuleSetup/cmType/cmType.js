// LINT_TAG 2C46754FA5BDA55B4DBBDC856F9F66F5DC3771C89F8310FDB992EA0CAB0BA84E
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import cmTypeService from './cmType.svc';
import cmTypeDomain from './cmType.domain';
import cmTypeComponent from './cmType.component';
import cmTypeList from './cmTypeList/cmTypeList';
import cmTypeActivation from './cmTypeActivation/cmTypeActivation';
import cmIntegration from './cmIntegration/cmIntegration';
import cmValidation from './cmValidation/cmValidation';
import cmVoidRevisionReassignment from './cmVoidRevisionReassignment/cmVoidRevisionReassignment';
import cmTypeUiConfig from './uiConfig/uiConfig';
import cmTypeRelations from './cmTypeRelations/cmTypeRelations';
import cmTypeNotifications from './cmTypeNotifications/cmTypeNotifications';
import cmTypeComments from './cmTypeComments/cmTypeComments';

let cmType = angular.module('app.cmType', [
    'ui.router',
    'ui.bootstrap',
    cmTypeList.name,
    cmTypeActivation.name,
    cmIntegration.name,
    cmValidation.name,
    cmVoidRevisionReassignment.name,
    cmTypeUiConfig.name,
    cmTypeRelations.name,
    cmTypeNotifications.name,
    cmTypeComments.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.cmtype', {
            "abstract": true,
            "url":      '/cmtype',
            "template": '<cmtype></cmtype>'
        });
    })
    .directive('cmtype', cmTypeComponent)
    .factory('cmTypeDomain', cmTypeDomain.factory)
    .factory('cmTypeService', cmTypeService.factory);

export default cmType;
