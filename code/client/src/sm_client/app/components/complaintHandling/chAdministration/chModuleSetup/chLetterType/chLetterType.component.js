// LINT_TAG 4101C09C303B35FCBE9903FB8E04634600E8C4455736222C3B789F705081BC63
'use strict';
import template from './chLetterType.html!text';
import controller from './chLetterTypeState.controller';

let chLetterTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeComponent;