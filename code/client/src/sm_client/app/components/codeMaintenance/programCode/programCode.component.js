// LINT_TAG FFA6D20A277D3F55B4BC39EF28869F9A55F2D0268EE88AE4152F6CC01D4CC1DB
'use strict';
import template from './programCode.html!text';
import controller from './programCode.controller';

let programCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeComponent;