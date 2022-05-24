// LINT_TAG AE88457598E774291C43B8017594E0BA419C86B75DAC3C50BAABEF3B0518EAE5
'use strict';
import template from './ipDefaultCriteria.html-modified.js';
import controller from './ipDefaultCriteriaState.controller';

let ipDefaultCriteriaComponent = function () {
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipDefaultCriteriaComponent;