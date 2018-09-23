// LINT_TAG 83AB1738959A2E64DCA16B1C72FDB06E796568371F6CE8B26519FF519AA4906B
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