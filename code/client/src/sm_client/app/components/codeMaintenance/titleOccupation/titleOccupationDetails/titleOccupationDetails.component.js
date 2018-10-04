// LINT_TAG 2B16EF07FA74936CDC80580D5E31C25B69840F73CAEA829E25CE80CE7B256E3F
'use strict';

import template from './titleOccupationDetails.html!text';
import controller from './titleOccupationDetails.controller';

let titleOccupationDetailsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default titleOccupationDetailsComponent;
