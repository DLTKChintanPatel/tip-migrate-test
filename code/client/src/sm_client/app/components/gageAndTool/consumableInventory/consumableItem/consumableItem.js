// LINT_TAG 45E36C97678A0ABC3E129512FFBB706DEBCE6EC643AAF219C27B28B8C2FB49AA
'use strict';

import 'angular-ui';
import 'angular-sanitize';
import 'angular-ui-router';
import 'angular-ui-sortable';
import angular from 'angular';
import consumableItemService from './consumableItem.svc';
import consumableItemDomain from './consumableItem.domain';
import consumableItemComponent from './consumableItem.component';
import consumableItemQuery from './consumableItemQuery/consumableItemQuery';
import consumableItemList from './consumableItemList/consumableItemList';
import consumableItemFormView from './consumableItemFormView/consumableItemFormView';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let consumableItem = angular.module('consumableItem', [
    'ui.router',
    'ui.bootstrap',
    consumableItemQuery.name,
    consumableItemList.name,
    consumableItemFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.consumableitem', {
                "abstract": true,
                "url":      '/consumableitem',
                "template": '<consumableitem></consumableitem>'
            });
    })
    .directive('consumableitem', consumableItemComponent)
    .factory('consumableItemDomain', consumableItemDomain.factory)
    .factory('consumableItemService', consumableItemService.factory);

export default consumableItem;