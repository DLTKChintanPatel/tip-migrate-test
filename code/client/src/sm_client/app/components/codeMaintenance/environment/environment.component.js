// LINT_TAG F94E9AF162725D4C4E3962853DACB03B1CA34D9ECDA59E447D6718F14E5E8765
'use strict';
import template from './environment.html!text';
import controller from './environmentState.controller';

let environmentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default environmentComponent;