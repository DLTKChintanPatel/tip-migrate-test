// LINT_TAG 9CDC0C75D50269C4181E67783F81384082F8427E9F84FB349CEB5F5C77DCDAD9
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
