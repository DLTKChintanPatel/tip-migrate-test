// LINT_TAG A25C1ACC20B3B291B25EA055FE135AFFAAA12A915ABDEDA556B231FC78013E4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './caStdTextsFindForm.html-modified.js';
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
