// LINT_TAG 97223C18E3DDA8FD3ABC18B60DD2473FF30825BBFA947F250E84B47EAC40FA59
'use strict';
import template from './RISerialNumber.html!text';
import controller from './RISerialNumber.controller';

let RISerialNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
			saveevent: '@',
			confirmModalYesEvent: '@',
			confirmModalNoEvent: '@',
			warningModalOkEvent: '@'
		},
		bindToController: true
	};
};

export default RISerialNumberComponent;
