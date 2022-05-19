// LINT_TAG 797B35EE457F41632DC25D199AE1E95A12B038B63BE1F64007A5DFEDF1126055
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './rskCodeFindForm.html-modified.js';
import controller from './rskCodeFindForm.controller';

let rskCodeFindFormComponent = function(){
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

export default rskCodeFindFormComponent;
