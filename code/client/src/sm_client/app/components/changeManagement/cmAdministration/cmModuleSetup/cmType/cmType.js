// LINT_TAG 9D9AA85F5DFD6B2737508890BA9A36BE8A7FC1926AA0C91FDB9EFF161BD61218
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

let cmType = angular.module('app.cmType', [
    'ui.router',
    'ui.bootstrap',
    cmTypeList.name,
    cmTypeActivation.name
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
