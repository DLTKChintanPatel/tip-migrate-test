'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import standardDispositionFormViewComponent from './standardDispositionFormView.component';
import standardDispositionFormViewService from './standardDispositionFormView.svc';

let standardDispositionFormView = angular.module('standarddispositionFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standarddisposition.standarddispositionformview', {
                url: '/standarddispositionformview',
                template: '<standarddispositionformview></standarddispositionformview>'
            });
    })
.directive('standarddispositionformview', standardDispositionFormViewComponent)
.directive('contenteditable',[ function() {
  return {
    require: 'ngModel',
    restrict: 'A',
    link: function(scope, elm, attr, ngModel) {

      function updateViewValue() {
        ngModel.$setViewValue(this.innerHTML);
      }

      //Or bind it to any other events
      elm.on('keyup', updateViewValue);

      scope.$on('$destroy', function() {
        elm.off('keyup', updateViewValue);
      });

      ngModel.$render = function() {
        elm.html(ngModel.$viewValue);
      }

    }
  }
}])
.factory('standardDispositionFormViewService', standardDispositionFormViewService.factory);

export default standardDispositionFormView;