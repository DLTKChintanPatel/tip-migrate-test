// LINT_TAG 12EC614514B34F6643868A91E55FABA2BA2D1B40D4668C6BF2F7E83BE27E8B73
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './countryCodeFindForm.html!text';
import controller from './countryCodeFindForm.controller';

let countryCodeFindFormComponent = function(){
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

export default countryCodeFindFormComponent;