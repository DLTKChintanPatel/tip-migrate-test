// LINT_TAG 795FB5F6723DC4F6FFC9538F53F3C6A78732C6FB8465D7D0FA87F1BA8B8B8882
'use strict';
import template from './standardDispositionFormView.html-modified.js';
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
