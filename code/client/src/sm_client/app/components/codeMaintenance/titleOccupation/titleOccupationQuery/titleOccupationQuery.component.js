// LINT_TAG E5AEB447A0D837938ED7705F55AEDA5B944FEEA44A3EF977CDB9CA802B96E7A0
'use strict';

import template from './titleOccupationQuery.html!text';
import controller from './titleOccupationQuery.controller';

let titleOccupationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default titleOccupationQueryComponent;
