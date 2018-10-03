// LINT_TAG BFD86E33A8A65EFE69D0731E1D220CDD427B18BC5EA42A40A0F903EAFE532D12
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
