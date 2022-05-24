// LINT_TAG 30DC1B2CB86B14F5BB724CADCA035DD2024ABCB2973EA8D09A7FDEDB326C0720
'use strict';
import template from './standardDispositionList.html-modified.js';
import controller from './standardDispositionList.controller';

let standardDispositionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardDispositionListComponent;
