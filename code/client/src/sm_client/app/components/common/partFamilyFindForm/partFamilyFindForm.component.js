// LINT_TAG A47C0AB4F5DF9620C60D447E48C3C16A6C19EE93F60E2F3C56864444D5466767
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