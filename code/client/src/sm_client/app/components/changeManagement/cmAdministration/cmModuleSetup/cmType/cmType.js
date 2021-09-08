// LINT_TAG CFFADFACEA38E49BA11F5993175A34FCD34E16408B57605434A57439F629557E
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

let cmType = angular.module('app.cmType', [
    'ui.router',
    'ui.bootstrap',
    cmTypeList.name,
    cmTypeActivation.name,
    cmIntegration.name,
    cmValidation.name,
    cmVoidRevisionReassignment.name,
    cmTypeUiConfig.name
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
