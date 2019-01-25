// LINT_TAG C3A5C01B05FAB2BE67C3D397CEB2A43CA3C433896B2A8C5B7A454F81C380F1E9
'use strict';
import template from './tmEscalationQuery.html!text';
import controller from './tmEscalationQuery.controller';

let tmEscalationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmEscalationQueryComponent;
