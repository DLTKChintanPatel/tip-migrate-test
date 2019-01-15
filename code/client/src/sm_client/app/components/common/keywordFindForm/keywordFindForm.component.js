// LINT_TAG BF7E2B8A77C965B3B3CDC3AC27C7A5BF5A44A3B15F4AC3F09F5E8DBBEEE846C3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './keywordFindForm.html!text';
import controller from './keywordFindForm.controller';

let keywordFindFormComponent = function() {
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

export default keywordFindFormComponent;