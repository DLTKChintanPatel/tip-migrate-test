// LINT_TAG F087007B681577A0CCB3E8E073B6F2BEEAC3077DE612C35B459221980EF6EEE0
'use strict';
import template from './criteriaClassification.html-modified.js';
import controller from './criteriaClassificationState.controller';

let criteriaClassificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaClassificationComponent;