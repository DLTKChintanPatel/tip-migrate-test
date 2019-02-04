// LINT_TAG 92FDD9BD24C5633574936F3CAA663CEA6A178A3126774021A79EDE1E35BA5D31
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './skillValidation.html!text';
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