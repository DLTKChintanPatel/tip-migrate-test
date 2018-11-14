// LINT_TAG A677AF3008AE5C7FB34C790A2244E12EE49612C609DEF8607B07C109D0E086ED
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './caCategoryFindForm.html!text';
import controller from './caCategoryFindForm.controller';

let caCategoryFindFormComponent = function(){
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

export default caCategoryFindFormComponent;
