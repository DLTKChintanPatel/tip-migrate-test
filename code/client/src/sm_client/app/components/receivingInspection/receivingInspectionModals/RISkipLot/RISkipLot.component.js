// LINT_TAG C777E6F7CD0DE7F46FE892F6CF6676C44CB1963889623567CB6D5D51D1C236C7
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