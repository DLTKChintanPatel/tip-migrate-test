// LINT_TAG A1056F4C726550FACEB183C396DE82BB2DF88979D4369D69D02B84C0CA244A3B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './partFamilyFindForm.html!text';
import controller from './partFamilyFindForm.controller';

let partFamilyFindFormComponent = function(){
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

export default partFamilyFindFormComponent;