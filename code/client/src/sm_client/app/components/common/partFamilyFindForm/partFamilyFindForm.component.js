// LINT_TAG 5CAF4573A0E6A94991338E765B82E0CF09B79FE7184838A3B29AF4EE35D22371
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