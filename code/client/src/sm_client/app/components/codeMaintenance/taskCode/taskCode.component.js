// LINT_TAG 3A2BB6C37D008F1240AA72623B7801ED59D5023D76B20CD070234756D66261BD
'use strict';
import template from './taskCode.html!text';
import controller from './taskCode.controller';

let taskCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeComponent;