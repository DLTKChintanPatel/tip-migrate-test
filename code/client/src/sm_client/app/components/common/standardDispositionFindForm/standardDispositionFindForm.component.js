// LINT_TAG 193FA947B7A1E85D23F1CCCD2496BC058210DABC7393E91E60C762331707E8C3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './standardDispositionFindForm.html!text';
import controller from './standardDispositionFindForm.controller';

let standardDispositionFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
            pagescope: '=',
           
		},
		bindToController: true
	};
};

export default standardDispositionFindFormComponent;