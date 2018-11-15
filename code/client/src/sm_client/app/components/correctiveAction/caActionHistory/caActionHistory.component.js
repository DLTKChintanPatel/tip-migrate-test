// LINT_TAG 2B81EB6253EC42211C00CCB2D8BB3A3716FEBEC01296B99493954D5AB75756C2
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