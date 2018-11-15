// LINT_TAG C68798F168FD09FA07ECAEB86FBECD9111EEF133CFF456361CADA216FAF1CBF7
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