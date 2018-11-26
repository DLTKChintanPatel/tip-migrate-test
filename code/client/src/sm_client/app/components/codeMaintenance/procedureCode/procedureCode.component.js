// LINT_TAG 7DB203C9114A501D5B69770029F0B42D1AD6DB9268FCC1CB1BA73FC9D5A63BC4
'use strict';
import template from './procedureCode.html!text';
import controller from './procedureCode.controller';

let procedureCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureCodeComponent;
