// LINT_TAG 1B0B57070C1EBF48C6119FE23BDF618C0DEA37DB67346C3C9F0A55D20C4B7DEE
'use strict';
import template from './assetStatus.html!text';
import controller from './assetStatusState.controller';

let assetStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusComponent;