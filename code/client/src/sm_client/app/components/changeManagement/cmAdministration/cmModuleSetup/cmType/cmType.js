// LINT_TAG 75DC3A9FD5F105FE406B17F9F2DDD9DD3071E17384AB98B78D37D4EF511F3D9A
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

let cmType = angular.module('app.cmType', [
    'ui.router',
    'ui.bootstrap',
    cmTypeList.name,
    cmTypeActivation.name,
    cmIntegration.name,
    cmValidation.name,
    cmVoidRevisionReassignment.name,
    cmTypeUiConfig.name,
    cmTypeRelations.name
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
