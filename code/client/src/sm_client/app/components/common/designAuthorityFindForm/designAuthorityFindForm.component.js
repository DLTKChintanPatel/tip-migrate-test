// LINT_TAG 67B9FD43DF15D18608DDCD1E008DF463C00A570D7337B030AA41778951345612
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './designAuthorityFindForm.html!text';
import controller from './designAuthorityFindForm.controller';

let designAuthorityFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default designAuthorityFindFormComponent;