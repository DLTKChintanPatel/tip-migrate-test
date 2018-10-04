// LINT_TAG A2DC88DF1D12F4D484AD2A5F81F4FAFF2F30C0A4342F2DC2D5B14C94879381A5
'use strict';
import template from './standardDisposition.html!text';
import controller from './standardDisposition.controller';

let standardDispositionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardDispositionComponent;