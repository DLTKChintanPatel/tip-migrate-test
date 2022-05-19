// LINT_TAG 2B4930D87D8B9C42DC9EB85BA9599DF9ADD3752AF29632525DE9FF7AFCA23E3E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './skillValidation.html-modified.js';
import controller from './skillValidation.controller';

let skillValidationComponent = function(){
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

export default skillValidationComponent;