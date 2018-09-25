// LINT_TAG 65A9E00E6703887E3567780CCE34CC6C78AC65EAF24ECF6BCEA91BB96AC3C249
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