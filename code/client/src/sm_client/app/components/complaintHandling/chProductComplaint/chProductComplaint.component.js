// LINT_TAG E5571238DD90021A87EECCA0B632CBE80E43FE25D3E3339E29EF5AB0A74EA92
'use strict';
import template from './chProductComplaint.html!text';
import controller from './chProductComplaint.controller';

let chProductComplaintComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProductComplaintComponent;