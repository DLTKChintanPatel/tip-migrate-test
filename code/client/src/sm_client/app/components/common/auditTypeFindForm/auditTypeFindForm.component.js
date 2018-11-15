// LINT_TAG B49A97518C17F1E275F182F887A2BBB659E1EFAAC17DFB8BF084DCFAE2D46F93
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './auditTypeFindForm.html!text';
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