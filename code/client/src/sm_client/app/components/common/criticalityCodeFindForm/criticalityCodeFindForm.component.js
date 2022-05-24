// LINT_TAG 6D84BF9766F89651EB4769F6D21C843BAAF6BA6C23E5776C3CD18559EF7B9B31
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './criticalityCodeFindForm.html-modified.js';
import controller from './criticalityCodeFindForm.controller';

let criticalityCodeFindFormComponent = function(){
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

export default criticalityCodeFindFormComponent;