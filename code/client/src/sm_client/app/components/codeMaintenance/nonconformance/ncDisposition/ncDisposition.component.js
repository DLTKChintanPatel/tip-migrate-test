// LINT_TAG 6B2DD8EDCECFE7FDD226150A2CCBBC5CAB62C1202D28C401D21884807049B0EF
'use strict';
import template from './ncDisposition.html!text';
import controller from './ncDisposition.controller';

let ncDispositionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncDispositionComponent;