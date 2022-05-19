// LINT_TAG DBEA21FC0CD29E52D0F98027D1AC175AB53BB66A18B933AF3FF2700B8FAD853D
'use strict';
import template from './workShiftQuery.html-modified.js';
import controller from './workShiftQuery.controller';

let workShiftQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workShiftQueryComponent;
