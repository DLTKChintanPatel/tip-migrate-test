// LINT_TAG D2773574F7F8421C1FC0982436CFCBCA799CE612EFCC6E738BD21A8A31698D2E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './fedSupllyCodeFindForm.html-modified.js';
import controller from './fedSupllyCodeFindForm.controller';

let fedSupplyCodeFindFormComponent = function(){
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

export default fedSupplyCodeFindFormComponent;