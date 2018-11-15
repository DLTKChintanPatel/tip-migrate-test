// LINT_TAG 932231D5724D19A29AAD3ADEC4E7FBFBA48DCD8C6E3E07E326A5425B8EEC72FA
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
