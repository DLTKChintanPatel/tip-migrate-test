// LINT_TAG 73B67BA21AE616010349E04EF6520789D0F9B8B498FCB0C89B52A6F1D4727F0E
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
