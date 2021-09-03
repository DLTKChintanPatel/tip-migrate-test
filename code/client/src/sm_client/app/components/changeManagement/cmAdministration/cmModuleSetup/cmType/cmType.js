// LINT_TAG D275F4C1EC499B5B396C0051B644BC12316F2479464FC2EC30C255BC82D6D33B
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

let cmType = angular.module('app.cmType', [
    'ui.router',
    'ui.bootstrap',
    cmTypeList.name,
    cmTypeActivation.name,
    cmIntegration.name,
    cmValidation.name,
    cmVoidRevisionReassignment.name,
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
