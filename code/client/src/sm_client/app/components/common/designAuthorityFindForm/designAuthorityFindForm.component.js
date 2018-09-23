// LINT_TAG AA060DF6C4FE4CEAC6759C6DDC404F54977756CA760EF9323D1F242DB3853932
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