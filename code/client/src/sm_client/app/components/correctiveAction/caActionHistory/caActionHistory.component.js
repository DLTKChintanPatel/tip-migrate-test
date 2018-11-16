// LINT_TAG BC49FBAA30151ADF6F0A6E8918A704812C2CFB7CCC02A1FD9AE849790C702F1E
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