// LINT_TAG 3A86F7ECAFE4BE5E234F429AB64C6A578EDFEDD2A4F6B441183FB7DB81988A2E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './fedSupllyClassificationFindForm.html-modified.js';
import controller from './fedSupllyClassificationFindForm.controller';

let fedSupllyClassificationFindFormComponent = function(){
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

export default fedSupllyClassificationFindFormComponent;