// LINT_TAG BE1690452AF675A002DB9BEEC8377C2AAC2F894A1F30ACDB35F024C453E18B25
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './caCodeFindForm.html!text';
import controller from './caCodeFindForm.controller';

let caCodeFindFormComponent = function(){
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

export default caCodeFindFormComponent;
