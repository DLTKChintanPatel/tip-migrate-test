// LINT_TAG 3EA8B8A1E2F5495AA4344ADFB2D183B25129F02633CE6BD7C66782FAC8203D1C
'use strict';
import template from './caActionHistory.html!text';
import controller from './caActionHistory.controller';

let caActionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caActionHistoryComponent;