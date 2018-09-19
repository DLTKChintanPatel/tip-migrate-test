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
