// LINT_TAG 4D556B822501055A04FCA3E25D1DAE30CADCFC0DC343D19511AF06B1A9AC1DB3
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