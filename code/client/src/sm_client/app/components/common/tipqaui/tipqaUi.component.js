'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './tipqaUi.html!text';
import controller from './tipqaUi.controller';

let tipqaUiComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            element :"=",
						lang: "=",
						pagescope: "="
        },
		bindToController: true
	};
};

export default tipqaUiComponent;
