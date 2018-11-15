// LINT_TAG F049DA8DC6C88B40203552A03997E0E4D30D77E622B9CD1FF47CCCF324D36716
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
