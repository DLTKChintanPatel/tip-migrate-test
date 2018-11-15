// LINT_TAG B75B83B16613EDDFE31BDA5B799FB78F46158F45E0D2EFEBEA4EDC9994D78115
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './caStdTextsFindForm.html!text';
import controller from './caStdTextsFindForm.controller';

let caStdTextsFindFormComponent = function(){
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

export default caStdTextsFindFormComponent;
