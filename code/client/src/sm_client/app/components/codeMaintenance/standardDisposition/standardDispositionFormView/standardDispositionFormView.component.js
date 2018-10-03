// LINT_TAG C8F051574DD60243E343554CDA50E62ECCB0A0154850D1DDE33163A8DB3D2D41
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
