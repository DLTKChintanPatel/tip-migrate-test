// LINT_TAG BBC8A09E10E8D9BAAED7F0E65F44A7B3537C0B66C017B2CA0F5A1E3DABC7B79F
'use strict';
import template from './caTypeRelStandardText.html!text';
import controller from './caTypeRelStandardText.controller';

let caTypeRelStandardTextComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelStandardTextComponent;