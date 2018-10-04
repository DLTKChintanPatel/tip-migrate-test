// LINT_TAG 7C8076C624A8B72DDC6202766D59C7F6A86F6E85E81647C62EF44DFEE08D9299
'use strict';
import template from './standardDispositionFormView.html!text';
import controller from './standardDispositionFormView.controller';

let standardDispositionFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardDispositionFormViewComponent;
