'use strict';
import angular from 'angular';
import 'angular-ui-router';
import <%= name %>Component from './<%= name %>.component';

let <%= name %>Module = angular.module('<%= name %>', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('<%= name %>', {
                url: '/<%= name %>',
                template: '<<%= name %>></<%=name %>>'
            });
    })
.directive('<%= name %>', <%= name %>Component);

export default <%= name %>Module;
