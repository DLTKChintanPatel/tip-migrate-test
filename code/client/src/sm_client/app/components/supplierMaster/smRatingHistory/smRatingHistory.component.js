'use strict';
import template from './smRatingHistory.html!text';
import controller from './smRatingHistory.controller';

let smRatingHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smRatingHistoryComponent;
