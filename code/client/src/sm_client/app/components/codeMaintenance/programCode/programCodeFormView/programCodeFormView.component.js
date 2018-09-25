// LINT_TAG FF8E731A049A7380CD8EFD06843CF75676F97EEBF53CEFA09752C0338FF98D4C
'use strict';
import template from './programCodeFormView.html!text';
import controller from './programCodeFormView.controller';

let programCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeFormViewComponent;
