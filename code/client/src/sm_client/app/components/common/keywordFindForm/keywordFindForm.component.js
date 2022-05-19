// LINT_TAG 7D906681EB3FC3E3F708952ECF5B5FC6A8CF74B35754B0E1972F191B5CF3D1B7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './keywordFindForm.html-modified.js';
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