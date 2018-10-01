// LINT_TAG 938A54186E1A7D8A1E0698D38713209F419AB370360EC481AD74353BFA152678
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