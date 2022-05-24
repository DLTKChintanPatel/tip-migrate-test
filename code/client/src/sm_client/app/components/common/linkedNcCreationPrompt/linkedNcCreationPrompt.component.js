// LINT_TAG C6C0BFEFD49FE91BA00681EE5D90638E0F7035262017643E68CA48B230714A54
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './linkedNcCreationPrompt.html-modified.js';
import controller from './linkedNcCreationPrompt.controller';

let linkedNcCreationPromptComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default linkedNcCreationPromptComponent;
