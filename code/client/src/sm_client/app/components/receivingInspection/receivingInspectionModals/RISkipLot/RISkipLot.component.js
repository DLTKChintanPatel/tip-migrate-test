// LINT_TAG 3A7F8F2280A7126E328EAB4D584004E4C8A37A671F83D37140A393708F8EDC06
'use strict';
import template from './RISkipLot.html!text';
import controller from './RISkipLot.controller';

let RISkipLotComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
			okfunction: '@',
		},
		bindToController: true
	};
};

export default RISkipLotComponent;