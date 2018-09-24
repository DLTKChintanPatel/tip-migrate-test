// LINT_TAG E2CC745F7DCEF80FB648DF666FDFADF8D8038004212308FDF82B322047D098B3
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