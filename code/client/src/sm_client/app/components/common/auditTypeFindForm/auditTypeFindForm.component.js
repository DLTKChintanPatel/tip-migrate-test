// LINT_TAG F6D8B2D5F087744B44408B73C625DECCCC24E3EB758E19E0FF9EC6757CAC34D3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './auditTypeFindForm.html-modified.js';
import controller from './auditTypeFindForm.controller';

let auditTypeFindFormComponent = function(){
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

export default auditTypeFindFormComponent;