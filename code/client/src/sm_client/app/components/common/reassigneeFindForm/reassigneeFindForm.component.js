'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './reassigneeFindForm.html-modified.js';
import controller from './reassigneeFindForm.controller';

let reassigneeFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default reassigneeFindFormComponent;
