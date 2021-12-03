// LINT_TAG 426FD15E2A7B583EDE5FBB816BC6636F71F2380DF716E0BD56395AD45EE8401C
'use strict';

import angular from "github:angular/bower-angular@1.8.2";
import gtMasterStockRoomLocationService from './gtMasterStockRoomLocation.svc';
import gtMasterStockRoomLocationComponent from './gtMasterStockRoomLocation.component';

let gtMasterStockRoomLocation = angular.module('gtmasterstockroomlocation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmasterstockroomlocation', {
                "url":      '/gtmasterstockroomlocation',
                "template": '<gtmasterstockroomlocation></gtmasterstockroomlocation>'
            });
    })
    .directive('gtmasterstockroomlocation', gtMasterStockRoomLocationComponent)
    .factory('gtMasterStockRoomLocationService', gtMasterStockRoomLocationService.factory);

export default gtMasterStockRoomLocation;
