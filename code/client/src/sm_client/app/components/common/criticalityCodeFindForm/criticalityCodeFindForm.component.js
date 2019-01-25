// LINT_TAG 2837C66564551116C16228F237E8C43B9E35A2C897074A5156AE00332EE2A8D3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './criticalityCodeFindForm.html!text';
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