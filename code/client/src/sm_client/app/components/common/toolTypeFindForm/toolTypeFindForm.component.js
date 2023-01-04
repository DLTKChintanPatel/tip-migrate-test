// LINT_TAG C6C8BDF398BF06BF7834F2C88DCA73119D2FC83B10427CD787BE8DAE1ED3D25D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './toolTypeFindForm.html-modified.js';
import controller from './toolTypeFindForm.controller';

let toolTypeFindFormComponent = function(){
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

export default toolTypeFindFormComponent;